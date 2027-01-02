import crypto from 'node:crypto';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { hashPassword } from './local-store';
import type {
  AiEvaluation,
  Archetype,
  Assignment,
  Attempt,
  Classroom,
  Exercise,
  ExerciseUnit,
  GradingJob,
  GradingStatus,
  QrUploadToken,
  RemediationItem,
  Student,
  Teacher,
  TeacherOverride,
  Admin,
  JepEntry,
  School,
  SchoolQuoteRequest,
  ExamLevel,
  SubscriptionStatus,
  BillingPlan,
} from '@/domain/types';
import type {
  DataStore,
  NewAssignmentInput,
  NewAttemptInput,
  NewRemediationInput,
  NewJepEntryInput,
} from './types';

function generatePin(): string {
  return String(crypto.randomInt(1000, 10000));
}

function normalizeIdentifier(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '.')
    .replace(/^\.+|\.+$/g, '');
}

/**
 * Production Supabase EU adapter (PostgreSQL + RLS + Private Storage bucket `copies`).
 * Uses service_role strictly on the server after verifying signed HttpOnly sessions.
 */
export class SupabaseDataStore implements DataStore {
  private readonly admin: SupabaseClient;
  private readonly anon: SupabaseClient;

  constructor(url: string, serviceRoleKey: string, anonKey: string) {
    this.admin = createClient(url, serviceRoleKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    this.anon = createClient(url, anonKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
  }

  async authenticateTeacher(email: string, password: string): Promise<Teacher | null> {
    const { data, error } = await this.anon.auth.signInWithPassword({
      email: email.trim().toLowerCase(),
      password,
    });
    if (error) {
      const msg = error.message.toLowerCase();
      const isInvalidCredentials =
        error.code === 'invalid_credentials' ||
        error.code === 'email_not_confirmed' ||
        msg.includes('invalid login credentials') ||
        (error.status === 400 && !msg.includes('api key'));
      if (isInvalidCredentials) {
        return null;
      }
      throw new Error(
        `Supabase Auth error (${error.code ?? error.status ?? 'unknown'}): ${error.message}`,
      );
    }
    if (!data.user) return null;

    const { data: row, error: tableError } = await this.admin
      .from('teachers')
      .select('*')
      .eq('id', data.user.id)
      .maybeSingle();

    if (tableError) {
      throw new Error(
        `Supabase teachers query failed (${tableError.code ?? 'unknown'}): ${tableError.message}`,
      );
    }
    if (!row) return null;
    return this.mapTeacher(row);
  }

  private mapTeacher(row: Record<string, unknown>): Teacher {
    return {
      id: row.id as string,
      email: row.email as string,
      name: row.name as string,
      passwordHash: '',
      schoolId: (row.school_id as string | null) ?? undefined,
      subscriptionStatus: (row.subscription_status as SubscriptionStatus | null) ?? 'none',
      plan: (row.plan as BillingPlan | null) ?? undefined,
      stripeCustomerId: (row.stripe_customer_id as string | null) ?? undefined,
      stripeSubscriptionId: (row.stripe_subscription_id as string | null) ?? undefined,
      currentPeriodEnd: (row.current_period_end as string | null) ?? undefined,
      createdAt: row.created_at as string,
    };
  }

  private mapStudent(row: Record<string, unknown>): Student {
    return {
      id: row.id as string,
      classId: row.class_id as string,
      identifier: row.identifier as string,
      displayName: row.display_name as string,
      pin: row.pin as string,
      passwordHash: (row.password_hash as string | null) ?? undefined,
      mustChangePassword: Boolean(row.must_change_password),
      billingType: (row.billing_type as Student['billingType'] | null) ?? 'school',
      subscriptionStatus: (row.subscription_status as SubscriptionStatus | null) ?? 'none',
      plan: (row.plan as BillingPlan | null) ?? undefined,
      email: (row.email as string | null) ?? undefined,
      level: (row.level as ExamLevel | null) ?? undefined,
      stripeCustomerId: (row.stripe_customer_id as string | null) ?? undefined,
      stripeSubscriptionId: (row.stripe_subscription_id as string | null) ?? undefined,
      currentPeriodEnd: (row.current_period_end as string | null) ?? undefined,
      createdAt: row.created_at as string,
    };
  }

  async getTeacherById(id: string): Promise<Teacher | null> {
    const { data } = await this.admin
      .from('teachers')
      .select('*')
      .eq('id', id)
      .maybeSingle();
    if (!data) return null;
    return this.mapTeacher(data);
  }

  async getTeacherByEmail(email: string): Promise<Teacher | null> {
    const { data } = await this.admin
      .from('teachers')
      .select('*')
      .eq('email', email.trim().toLowerCase())
      .maybeSingle();
    if (!data) return null;
    return this.mapTeacher(data);
  }

  async listTeachers(): Promise<Teacher[]> {
    const { data, error } = await this.admin
      .from('teachers')
      .select('*')
      .order('created_at', { ascending: false });
    if (error || !data) return [];
    return data.map((r) => this.mapTeacher(r));
  }

  async createTeacher(email: string, name: string, password: string): Promise<Teacher> {
    const normalizedEmail = email.trim().toLowerCase();
    const cleanName = name.trim();
    const { data: existing } = await this.admin
      .from('teachers')
      .select('id')
      .eq('email', normalizedEmail)
      .maybeSingle();
    if (existing) {
      throw new Error('Un compte enseignant existe déjà avec cet email.');
    }
    const { data: authCreated, error: authErr } = await this.admin.auth.admin.createUser({
      email: normalizedEmail,
      password,
      email_confirm: true,
      user_metadata: { name: cleanName },
    });
    if (authErr || !authCreated.user) {
      throw new Error(authErr?.message ?? 'Impossible de créer le compte enseignant.');
    }
    const { data, error } = await this.admin
      .from('teachers')
      .insert({
        id: authCreated.user.id,
        email: normalizedEmail,
        name: cleanName,
      })
      .select('id, email, name, created_at')
      .single();
    if (error || !data) {
      throw new Error(error?.message ?? 'Impossible de créer le compte enseignant.');
    }
    return {
      id: data.id as string,
      email: data.email as string,
      name: data.name as string,
      passwordHash: '',
      createdAt: data.created_at as string,
    };
  }

  async listClassesByTeacher(teacherId: string): Promise<Classroom[]> {
    const { data } = await this.admin
      .from('classes')
      .select('*')
      .eq('teacher_id', teacherId)
      .order('created_at', { ascending: false });
    return (data ?? []).map((r) => ({
      id: r.id as string,
      teacherId: r.teacher_id as string,
      name: r.name as string,
      code: r.code as string,
      hourlyQuotaPerStudent: Number(r.hourly_quota_per_student),
      createdAt: r.created_at as string,
    }));
  }

  async getClassById(classId: string): Promise<Classroom | null> {
    const { data } = await this.admin
      .from('classes')
      .select('*')
      .eq('id', classId)
      .maybeSingle();
    if (!data) return null;
    return {
      id: data.id as string,
      teacherId: data.teacher_id as string,
      name: data.name as string,
      code: data.code as string,
      hourlyQuotaPerStudent: Number(data.hourly_quota_per_student),
      createdAt: data.created_at as string,
    };
  }

  async getClassByCode(code: string): Promise<Classroom | null> {
    const escapedCode = code.trim().replace(/[\\%_]/g, '\\$&');
    const { data, error } = await this.admin
      .from('classes')
      .select('*')
      .ilike('code', escapedCode)
      .maybeSingle();
    if (error) {
      throw new Error(
        `Supabase classes query failed (${error.code ?? 'unknown'}): ${error.message}`,
      );
    }
    if (!data) return null;
    return {
      id: data.id as string,
      teacherId: data.teacher_id as string,
      name: data.name as string,
      code: data.code as string,
      hourlyQuotaPerStudent: Number(data.hourly_quota_per_student),
      createdAt: data.created_at as string,
    };
  }

  async createClass(
    teacherId: string,
    name: string,
    hourlyQuotaPerStudent = 20,
  ): Promise<Classroom> {
    const prefix = name
      .toUpperCase()
      .replace(/[^A-Z0-9]+/g, '')
      .slice(0, 6) || 'TERM';
    const code = `${prefix}-${crypto.randomInt(10, 99)}`;
    const { data, error } = await this.admin
      .from('classes')
      .insert({
        teacher_id: teacherId,
        name: name.trim(),
        code,
        hourly_quota_per_student: hourlyQuotaPerStudent,
      })
      .select('*')
      .single();
    if (error || !data) throw new Error(error?.message ?? 'Failed to create class');
    return {
      id: data.id as string,
      teacherId: data.teacher_id as string,
      name: data.name as string,
      code: data.code as string,
      hourlyQuotaPerStudent: Number(data.hourly_quota_per_student),
      createdAt: data.created_at as string,
    };
  }

  async purgeClass(classId: string, teacherId: string): Promise<boolean> {
    const students = await this.listStudentsByClass(classId);
    const { error, count } = await this.admin
      .from('classes')
      .delete({ count: 'exact' })
      .eq('id', classId)
      .eq('teacher_id', teacherId);
    if (error) throw new Error(error.message);
    if ((count ?? 0) === 0) return false;

    // RGPD: delete private storage copy photos for every purged student
    for (const s of students) {
      const safeId = s.id.replace(/[^a-zA-Z0-9_-]/g, '');
      const { data: files, error: listErr } = await this.admin.storage
        .from('copies')
        .list(safeId, { limit: 1000 });
      if (!listErr && files && files.length > 0) {
        const paths = files.map((f) => `${safeId}/${f.name}`);
        await this.admin.storage.from('copies').remove(paths);
      }
    }
    return true;
  }

  async listStudentsByClass(classId: string): Promise<Student[]> {
    const { data, error } = await this.admin
      .from('students')
      .select('*')
      .eq('class_id', classId)
      .order('display_name', { ascending: true });
    if (error) {
      throw new Error(
        `Supabase students query failed (${error.code ?? 'unknown'}): ${error.message}`,
      );
    }
    return (data ?? []).map((r) => this.mapStudent(r));
  }

  async registerStudentWithPin(
    classId: string,
    displayName: string,
    pin: string,
  ): Promise<Student> {
    const cleanName = displayName.trim();
    const existing = await this.listStudentsByClass(classId);
    const used = new Set(existing.map((s) => s.identifier.toLowerCase()));
    const base = normalizeIdentifier(cleanName) || 'eleve';
    let identifier = base;
    let idx = 2;
    while (used.has(identifier)) {
      identifier = `${base}${idx}`;
      idx += 1;
    }
    const { data, error } = await this.admin
      .from('students')
      .insert({
        class_id: classId,
        identifier,
        display_name: cleanName,
        pin,
      })
      .select('*')
      .single();
    if (error || !data) {
      throw new Error(error?.message ?? 'Impossible de créer le compte élève.');
    }
    return {
      id: data.id as string,
      classId: data.class_id as string,
      identifier: data.identifier as string,
      displayName: data.display_name as string,
      pin: data.pin as string,
      createdAt: data.created_at as string,
    };
  }

  async getStudentById(studentId: string): Promise<Student | null> {
    const { data } = await this.admin
      .from('students')
      .select('*')
      .eq('id', studentId)
      .maybeSingle();
    if (!data) return null;
    return this.mapStudent(data);
  }

  async bulkCreateStudents(
    classId: string,
    names: readonly string[],
  ): Promise<Student[]> {
    const existing = await this.listStudentsByClass(classId);
    const used = new Set(existing.map((s) => s.identifier.toLowerCase()));
    const rows = [];
    for (const raw of names) {
      const displayName = raw.trim();
      if (!displayName) continue;
      const base = normalizeIdentifier(displayName) || 'eleve';
      let identifier = base;
      let idx = 2;
      while (used.has(identifier)) {
        identifier = `${base}${idx}`;
        idx += 1;
      }
      used.add(identifier);
      rows.push({
        class_id: classId,
        identifier,
        display_name: displayName,
        pin: generatePin(),
      });
    }
    if (rows.length === 0) return [];
    const { data, error } = await this.admin
      .from('students')
      .insert(rows)
      .select('*');
    if (error || !data) throw new Error(error?.message ?? 'Failed to insert students');
    return data.map((r) => ({
      id: r.id as string,
      classId: r.class_id as string,
      identifier: r.identifier as string,
      displayName: r.display_name as string,
      pin: r.pin as string,
      createdAt: r.created_at as string,
    }));
  }

  async resetStudentPin(studentId: string): Promise<Student | null> {
    const { data } = await this.admin
      .from('students')
      .update({ pin: generatePin() })
      .eq('id', studentId)
      .select('*')
      .maybeSingle();
    if (!data) return null;
    return {
      id: data.id as string,
      classId: data.class_id as string,
      identifier: data.identifier as string,
      displayName: data.display_name as string,
      pin: data.pin as string,
      createdAt: data.created_at as string,
    };
  }

  async authenticateStudent(
    classCode: string,
    identifier: string,
    pin: string,
  ): Promise<Student | null> {
    const cls = await this.getClassByCode(classCode);
    if (!cls) return null;
    const students = await this.listStudentsByClass(cls.id);
    const norm = normalizeIdentifier(identifier);
    const lower = identifier.trim().toLowerCase();
    return (
      students.find((s) => {
        const idMatch =
          s.identifier.toLowerCase() === norm ||
          s.identifier.toLowerCase() === lower ||
          s.displayName.toLowerCase() === lower;
        if (!idMatch) return false;
        const candidate = pin.trim();
        if (s.passwordHash) {
          return s.passwordHash === hashPassword(candidate);
        }
        return s.pin === candidate;
      }) ?? null
    );
  }

  async updateStudentPassword(
    studentId: string,
    passwordHash: string,
    mustChangePassword: boolean,
  ): Promise<Student | null> {
    const { data, error } = await this.admin
      .from('students')
      .update({
        password_hash: passwordHash,
        must_change_password: mustChangePassword,
      })
      .eq('id', studentId)
      .select('*')
      .maybeSingle();
    if (error || !data) return null;
    return this.mapStudent(data);
  }

  async listArchetypes(): Promise<Archetype[]> {
    const { data } = await this.admin.from('archetypes').select('*');
    return (data ?? []).map((r) => ({
      id: r.id as string,
      theme: r.theme as Archetype['theme'],
      title: r.title as string,
      shortTitle: r.short_title as string,
      typicalPoints: Number(r.typical_points),
      description: r.description as string,
      scaffoldTemplate: r.scaffold_template as string,
      criteria: r.criteria as Archetype['criteria'],
      errorCodes: r.error_codes as Archetype['errorCodes'],
    }));
  }

  async getArchetypeById(id: string): Promise<Archetype | null> {
    const { data } = await this.admin
      .from('archetypes')
      .select('*')
      .eq('id', id)
      .maybeSingle();
    if (!data) return null;
    return {
      id: data.id as string,
      theme: data.theme as Archetype['theme'],
      title: data.title as string,
      shortTitle: data.short_title as string,
      typicalPoints: Number(data.typical_points),
      description: data.description as string,
      scaffoldTemplate: data.scaffold_template as string,
      criteria: data.criteria as Archetype['criteria'],
      errorCodes: data.error_codes as Archetype['errorCodes'],
    };
  }

  async updateArchetype(archetype: Archetype): Promise<Archetype> {
    const { error } = await this.admin.from('archetypes').upsert({
      id: archetype.id,
      theme: archetype.theme,
      title: archetype.title,
      short_title: archetype.shortTitle,
      typical_points: archetype.typicalPoints,
      description: archetype.description,
      scaffold_template: archetype.scaffoldTemplate,
      criteria: archetype.criteria,
      error_codes: archetype.errorCodes,
      updated_at: new Date().toISOString(),
    });
    if (error) throw new Error(error.message);
    return archetype;
  }

  private mapExerciseRow(
    row: Record<string, unknown>,
    units: Record<string, unknown>[],
  ): Exercise {
    const mappedUnits: ExerciseUnit[] = units
      .sort((a, b) => Number(a.order_index) - Number(b.order_index))
      .map((u) => ({
        id: u.id as string,
        exerciseId: u.exercise_id as string,
        orderIndex: Number(u.order_index),
        label: u.label as string,
        prompt: u.prompt as string,
        admittedPrerequisites: (u.admitted_prerequisites as string) ?? '',
        primaryArchetypeId: u.primary_archetype_id as string,
        secondaryArchetypeId: (u.secondary_archetype_id as string | null) ?? undefined,
        maxPoints: Number(u.max_points),
        hints: (u.hints as string[]) ?? [],
        officialSolution: u.official_solution as string,
        figureUrls: (u.figure_urls as string[]) ?? [],
      }));

    return {
      id: row.id as string,
      title: row.title as string,
      year: Number(row.year),
      center: row.center as string,
      day: (row.day as string) ?? '',
      exerciseNumber: Number(row.exercise_number),
      theme: row.theme as Exercise['theme'],
      totalPoints: Number(row.total_points),
      recommendedMinutes: Number(row.recommended_minutes),
      genericSourceLabel: row.generic_source_label as string,
      genericUrl: row.generic_url as string,
      context: row.context as string,
      figureUrls: (row.figure_urls as string[]) ?? [],
      units: mappedUnits,
      createdAt: row.created_at as string,
      updatedAt: row.updated_at as string,
    };
  }

  async listExercises(): Promise<Exercise[]> {
    const [{ data: exRows }, { data: unitRows }] = await Promise.all([
      this.admin.from('exercises').select('*').order('year', { ascending: false }),
      this.admin.from('exercise_units').select('*'),
    ]);
    const unitsByEx = new Map<string, Record<string, unknown>[]>();
    for (const u of (unitRows ?? []) as Record<string, unknown>[]) {
      const exId = u.exercise_id as string;
      const list = unitsByEx.get(exId) ?? [];
      list.push(u);
      unitsByEx.set(exId, list);
    }
    return ((exRows ?? []) as Record<string, unknown>[]).map((row) =>
      this.mapExerciseRow(row, unitsByEx.get(row.id as string) ?? []),
    );
  }

  async getExerciseById(id: string): Promise<Exercise | null> {
    const [{ data: exRow }, { data: unitRows }] = await Promise.all([
      this.admin.from('exercises').select('*').eq('id', id).maybeSingle(),
      this.admin.from('exercise_units').select('*').eq('exercise_id', id),
    ]);
    if (!exRow) return null;
    return this.mapExerciseRow(
      exRow as Record<string, unknown>,
      (unitRows ?? []) as Record<string, unknown>[],
    );
  }

  async upsertExercise(exercise: Exercise): Promise<Exercise> {
    const now = new Date().toISOString();
    const { error: exErr } = await this.admin.from('exercises').upsert({
      id: exercise.id,
      title: exercise.title,
      year: exercise.year,
      center: exercise.center,
      day: exercise.day,
      exercise_number: exercise.exerciseNumber,
      theme: exercise.theme,
      total_points: exercise.totalPoints,
      recommended_minutes: exercise.recommendedMinutes,
      generic_source_label: exercise.genericSourceLabel,
      generic_url: exercise.genericUrl,
      context: exercise.context,
      figure_urls: exercise.figureUrls ?? [],
      updated_at: now,
    });
    if (exErr) throw new Error(exErr.message);

    for (const u of exercise.units) {
      const { error: uErr } = await this.admin.from('exercise_units').upsert({
        id: u.id,
        exercise_id: exercise.id,
        order_index: u.orderIndex,
        label: u.label,
        prompt: u.prompt,
        admitted_prerequisites: u.admittedPrerequisites,
        primary_archetype_id: u.primaryArchetypeId,
        secondary_archetype_id: u.secondaryArchetypeId ?? null,
        max_points: u.maxPoints,
        hints: u.hints,
        official_solution: u.officialSolution,
        figure_urls: u.figureUrls ?? [],
      });
      if (uErr) throw new Error(uErr.message);
    }
    return { ...exercise, updatedAt: now };
  }

  private mapAttemptRow(r: Record<string, unknown>): Attempt {
    return {
      id: r.id as string,
      studentId: r.student_id as string,
      classId: r.class_id as string,
      exerciseId: r.exercise_id as string,
      unitId: (r.unit_id as string | null) ?? undefined,
      assignmentId: (r.assignment_id as string | null) ?? undefined,
      mode: r.mode as Attempt['mode'],
      modality: r.modality as Attempt['modality'],
      onlineAnswer: (r.online_answer as string | null) ?? undefined,
      photoUrls: (r.photo_urls as string[]) ?? [],
      hintsUsedCount: Number(r.hints_used_count ?? 0),
      scaffoldUsed: Boolean(r.scaffold_used),
      durationSeconds: r.duration_seconds !== null ? Number(r.duration_seconds) : undefined,
      isLate: Boolean(r.is_late),
      status: r.status as GradingStatus,
      errorMessage: (r.error_message as string | null) ?? undefined,
      unitSnapshots: (r.unit_snapshots as Attempt['unitSnapshots']) ?? [],
      aiEvaluation: (r.ai_evaluation as AiEvaluation | null) ?? undefined,
      teacherOverride: (r.teacher_override as TeacherOverride | null) ?? undefined,
      createdAt: r.created_at as string,
      updatedAt: r.updated_at as string,
    };
  }

  async createAttempt(input: NewAttemptInput): Promise<Attempt> {
    const { data, error } = await this.admin
      .from('attempts')
      .insert({
        student_id: input.studentId,
        class_id: input.classId,
        exercise_id: input.exerciseId,
        unit_id: input.unitId ?? null,
        assignment_id: input.assignmentId ?? null,
        mode: input.mode,
        modality: input.modality,
        online_answer: input.onlineAnswer ?? null,
        photo_urls: input.photoUrls,
        hints_used_count: input.hintsUsedCount,
        scaffold_used: input.scaffoldUsed,
        duration_seconds: input.durationSeconds ?? null,
        is_late: input.isLate,
        status: input.status,
        error_message: input.errorMessage ?? null,
        unit_snapshots: input.unitSnapshots,
        ai_evaluation: input.aiEvaluation ?? null,
        teacher_override: input.teacherOverride ?? null,
      })
      .select('*')
      .single();
    if (error || !data) throw new Error(error?.message ?? 'Failed to create attempt');
    return this.mapAttemptRow(data as Record<string, unknown>);
  }

  async getAttemptById(id: string): Promise<Attempt | null> {
    const { data } = await this.admin
      .from('attempts')
      .select('*')
      .eq('id', id)
      .maybeSingle();
    return data ? this.mapAttemptRow(data as Record<string, unknown>) : null;
  }

  async listAttemptsByStudent(studentId: string): Promise<Attempt[]> {
    const all: Attempt[] = [];
    const pageSize = 1000;
    for (let from = 0; ; from += pageSize) {
      const { data, error } = await this.admin
        .from('attempts')
        .select('*')
        .eq('student_id', studentId)
        .order('created_at', { ascending: false })
        .range(from, from + pageSize - 1);
      if (error) throw new Error(error.message);
      const rows = (data ?? []) as Record<string, unknown>[];
      all.push(...rows.map((r) => this.mapAttemptRow(r)));
      if (rows.length < pageSize) break;
    }
    return all;
  }

  async listAttemptsByClass(classId: string): Promise<Attempt[]> {
    const all: Attempt[] = [];
    const pageSize = 1000;
    for (let from = 0; ; from += pageSize) {
      const { data, error } = await this.admin
        .from('attempts')
        .select('*')
        .eq('class_id', classId)
        .order('created_at', { ascending: false })
        .range(from, from + pageSize - 1);
      if (error) throw new Error(error.message);
      const rows = (data ?? []) as Record<string, unknown>[];
      all.push(...rows.map((r) => this.mapAttemptRow(r)));
      if (rows.length < pageSize) break;
    }
    return all;
  }

  async updateAttemptGrading(
    attemptId: string,
    patch: {
      status: GradingStatus;
      aiEvaluation?: AiEvaluation;
      errorMessage?: string;
    },
  ): Promise<Attempt | null> {
    const updatePayload: Record<string, unknown> = {
      status: patch.status,
      error_message: patch.errorMessage ?? null,
      updated_at: new Date().toISOString(),
    };
    if (patch.aiEvaluation !== undefined) {
      updatePayload.ai_evaluation = patch.aiEvaluation;
    }
    const { data, error } = await this.admin
      .from('attempts')
      .update(updatePayload)
      .eq('id', attemptId)
      .select('*')
      .maybeSingle();
    if (error) throw new Error(error.message);
    return data ? this.mapAttemptRow(data as Record<string, unknown>) : null;
  }

  async applyTeacherOverride(
    attemptId: string,
    override: TeacherOverride,
  ): Promise<Attempt | null> {
    const { data, error } = await this.admin
      .from('attempts')
      .update({
        status: 'graded',
        teacher_override: override,
        updated_at: new Date().toISOString(),
      })
      .eq('id', attemptId)
      .select('*')
      .maybeSingle();
    if (error) throw new Error(error.message);
    return data ? this.mapAttemptRow(data as Record<string, unknown>) : null;
  }

  async createGradingJob(attemptId: string, studentId: string): Promise<GradingJob> {
    const { data, error } = await this.admin
      .from('grading_jobs')
      .insert({ attempt_id: attemptId, student_id: studentId, status: 'pending' })
      .select('*')
      .single();
    if (error || !data) throw new Error(error?.message ?? 'Failed to create job');
    return {
      id: data.id as string,
      attemptId: data.attempt_id as string,
      studentId: data.student_id as string,
      status: data.status as GradingStatus,
      attemptsCount: Number(data.attempts_count),
      lastError: (data.last_error as string | null) ?? undefined,
      createdAt: data.created_at as string,
      updatedAt: data.updated_at as string,
    };
  }

  async getGradingJobById(jobId: string): Promise<GradingJob | null> {
    const { data } = await this.admin
      .from('grading_jobs')
      .select('*')
      .eq('id', jobId)
      .maybeSingle();
    if (!data) return null;
    return {
      id: data.id as string,
      attemptId: data.attempt_id as string,
      studentId: data.student_id as string,
      status: data.status as GradingStatus,
      attemptsCount: Number(data.attempts_count),
      lastError: (data.last_error as string | null) ?? undefined,
      createdAt: data.created_at as string,
      updatedAt: data.updated_at as string,
    };
  }

  async updateGradingJob(
    jobId: string,
    patch: Partial<Pick<GradingJob, 'status' | 'attemptsCount' | 'lastError'>>,
  ): Promise<GradingJob | null> {
    const { data } = await this.admin
      .from('grading_jobs')
      .update({
        ...(patch.status ? { status: patch.status } : {}),
        ...(patch.attemptsCount !== undefined
          ? { attempts_count: patch.attemptsCount }
          : {}),
        ...(patch.lastError !== undefined ? { last_error: patch.lastError } : {}),
        updated_at: new Date().toISOString(),
      })
      .eq('id', jobId)
      .select('*')
      .maybeSingle();
    if (!data) return null;
    return {
      id: data.id as string,
      attemptId: data.attempt_id as string,
      studentId: data.student_id as string,
      status: data.status as GradingStatus,
      attemptsCount: Number(data.attempts_count),
      lastError: (data.last_error as string | null) ?? undefined,
      createdAt: data.created_at as string,
      updatedAt: data.updated_at as string,
    };
  }

  async countRecentJobsForStudent(
    studentId: string,
    sinceIso: string,
  ): Promise<number> {
    const { count, error } = await this.admin
      .from('grading_jobs')
      .select('id', { count: 'exact', head: true })
      .eq('student_id', studentId)
      .gte('created_at', sinceIso);
    if (error) {
      throw new Error(`Impossible de vérifier le quota horaire : ${error.message}`);
    }
    return count ?? 0;
  }

  async listRemediationByStudent(studentId: string): Promise<RemediationItem[]> {
    const { data } = await this.admin
      .from('remediation_items')
      .select('*')
      .eq('student_id', studentId)
      .order('due_at', { ascending: true });
    return (data ?? []).map((r) => ({
      id: r.id as string,
      studentId: r.student_id as string,
      archetypeId: r.archetype_id as string,
      exerciseId: r.exercise_id as string,
      unitId: r.unit_id as string,
      reason: r.reason as RemediationItem['reason'],
      reviewStage: Number(r.review_stage) as 0 | 1 | 2,
      dueAt: r.due_at as string,
      completedAt: (r.completed_at as string | null) ?? undefined,
      createdAt: r.created_at as string,
    }));
  }

  async addRemediationItems(
    items: readonly NewRemediationInput[],
  ): Promise<RemediationItem[]> {
    if (items.length === 0) return [];
    const { data, error } = await this.admin
      .from('remediation_items')
      .insert(
        items.map((item) => ({
          student_id: item.studentId,
          archetype_id: item.archetypeId,
          exercise_id: item.exerciseId,
          unit_id: item.unitId,
          reason: item.reason,
          review_stage: item.reviewStage,
          due_at: item.dueAt,
        })),
      )
      .select('*');
    if (error || !data) throw new Error(error?.message ?? 'Failed to add remediation');
    return data.map((r) => ({
      id: r.id as string,
      studentId: r.student_id as string,
      archetypeId: r.archetype_id as string,
      exerciseId: r.exercise_id as string,
      unitId: r.unit_id as string,
      reason: r.reason as RemediationItem['reason'],
      reviewStage: Number(r.review_stage) as 0 | 1 | 2,
      dueAt: r.due_at as string,
      completedAt: (r.completed_at as string | null) ?? undefined,
      createdAt: r.created_at as string,
    }));
  }

  async completeRemediationItems(
    ids: readonly string[],
    completedAt: string,
  ): Promise<void> {
    if (ids.length === 0) return;
    await this.admin
      .from('remediation_items')
      .update({ completed_at: completedAt })
      .in('id', [...ids]);
  }

  async listAssignmentsByClass(classId: string): Promise<Assignment[]> {
    const { data } = await this.admin
      .from('assignments')
      .select('*')
      .eq('class_id', classId)
      .order('created_at', { ascending: false });
    return (data ?? []).map((r) => ({
      id: r.id as string,
      teacherId: r.teacher_id as string,
      classId: r.class_id as string,
      title: r.title as string,
      targetType: r.target_type as Assignment['targetType'],
      exerciseId: (r.exercise_id as string | null) ?? undefined,
      mode: r.mode as Assignment['mode'],
      archetypeIds: (r.archetype_ids as string[]) ?? [],
      targetUnitIds: (r.target_unit_ids as string[]) ?? [],
      studentIds: (r.student_ids as string[]) ?? [],
      dueAt: r.due_at as string,
      blockAfterDueDate: Boolean(r.block_after_due_date),
      createdAt: r.created_at as string,
    }));
  }

  async getAssignmentById(id: string): Promise<Assignment | null> {
    const { data } = await this.admin
      .from('assignments')
      .select('*')
      .eq('id', id)
      .maybeSingle();
    if (!data) return null;
    return {
      id: data.id as string,
      teacherId: data.teacher_id as string,
      classId: data.class_id as string,
      title: data.title as string,
      targetType: data.target_type as Assignment['targetType'],
      exerciseId: (data.exercise_id as string | null) ?? undefined,
      mode: data.mode as Assignment['mode'],
      archetypeIds: (data.archetype_ids as string[]) ?? [],
      targetUnitIds: (data.target_unit_ids as string[]) ?? [],
      studentIds: (data.student_ids as string[]) ?? [],
      dueAt: data.due_at as string,
      blockAfterDueDate: Boolean(data.block_after_due_date),
      createdAt: data.created_at as string,
    };
  }

  async createAssignment(input: NewAssignmentInput): Promise<Assignment> {
    const { data, error } = await this.admin
      .from('assignments')
      .insert({
        teacher_id: input.teacherId,
        class_id: input.classId,
        title: input.title,
        target_type: input.targetType,
        exercise_id: input.exerciseId ?? null,
        mode: input.mode,
        archetype_ids: input.archetypeIds,
        target_unit_ids: input.targetUnitIds,
        student_ids: input.studentIds,
        due_at: input.dueAt,
        block_after_due_date: input.blockAfterDueDate,
      })
      .select('*')
      .single();
    if (error || !data) throw new Error(error?.message ?? 'Failed to create assignment');
    return {
      id: data.id as string,
      teacherId: data.teacher_id as string,
      classId: data.class_id as string,
      title: data.title as string,
      targetType: data.target_type as Assignment['targetType'],
      exerciseId: (data.exercise_id as string | null) ?? undefined,
      mode: data.mode as Assignment['mode'],
      archetypeIds: (data.archetype_ids as string[]) ?? [],
      targetUnitIds: (data.target_unit_ids as string[]) ?? [],
      studentIds: (data.student_ids as string[]) ?? [],
      dueAt: data.due_at as string,
      blockAfterDueDate: Boolean(data.block_after_due_date),
      createdAt: data.created_at as string,
    };
  }

  async saveCopyPhoto(params: {
    studentId: string;
    buffer: Buffer;
    mimeType: string;
  }): Promise<string> {
    const ext = params.mimeType.includes('png')
      ? 'png'
      : params.mimeType.includes('webp')
        ? 'webp'
        : 'jpg';
    const safeStudent = params.studentId.replace(/[^a-zA-Z0-9_-]/g, '');
    const suffix = `${Date.now()}_${crypto.randomBytes(4).toString('hex')}.${ext}`;
    const objectPath = `${safeStudent}/${suffix}`;
    const { error } = await this.admin.storage
      .from('copies')
      .upload(objectPath, params.buffer, {
        contentType: params.mimeType,
        upsert: false,
      });
    if (error) throw new Error(error.message);
    // Unified authenticated proxy URL renderable in <img src> across both local and Supabase modes
    return `/api/uploads/${safeStudent}_${suffix}`;
  }

  async readCopyPhoto(
    photoUrl: string,
  ): Promise<{ buffer: Buffer; mimeType: string } | null> {
    let objectPath: string | null = null;
    if (photoUrl.startsWith('/api/uploads/')) {
      const fileName = photoUrl.slice('/api/uploads/'.length);
      if (
        !fileName ||
        fileName.includes('..') ||
        fileName.includes('/') ||
        fileName.includes('\\')
      ) {
        return null;
      }
      const sep = fileName.indexOf('_');
      if (sep <= 0) return null;
      const studentPart = fileName.slice(0, sep);
      const rest = fileName.slice(sep + 1);
      objectPath = `${studentPart}/${rest}`;
    } else if (photoUrl.startsWith('supabase://copies/')) {
      const raw = photoUrl.slice('supabase://copies/'.length);
      if (!raw || raw.includes('..') || raw.startsWith('/')) return null;
      objectPath = raw;
    }
    if (!objectPath) return null;
    const { data, error } = await this.admin.storage
      .from('copies')
      .download(objectPath);
    if (error || !data) return null;
    const arr = await data.arrayBuffer();
    return { buffer: Buffer.from(arr), mimeType: data.type || 'image/jpeg' };
  }

  async createQrToken(token: QrUploadToken): Promise<QrUploadToken> {
    const { error } = await this.admin.from('qr_upload_tokens').insert({
      token: token.token,
      student_id: token.studentId,
      class_id: token.classId,
      exercise_id: token.exerciseId,
      unit_id: token.unitId ?? null,
      mode: token.mode,
      max_pages: token.maxPages,
      uploaded_photo_urls: token.uploadedPhotoUrls,
      consumed: token.consumed,
      expires_at: token.expiresAt,
    });
    if (error) throw new Error(error.message);
    return token;
  }

  async getQrToken(token: string): Promise<QrUploadToken | null> {
    const { data } = await this.admin
      .from('qr_upload_tokens')
      .select('*')
      .eq('token', token)
      .maybeSingle();
    if (!data) return null;
    return {
      token: data.token as string,
      studentId: data.student_id as string,
      classId: data.class_id as string,
      exerciseId: data.exercise_id as string,
      unitId: (data.unit_id as string | null) ?? undefined,
      mode: data.mode as QrUploadToken['mode'],
      maxPages: Number(data.max_pages),
      uploadedPhotoUrls: (data.uploaded_photo_urls as string[]) ?? [],
      consumed: Boolean(data.consumed),
      expiresAt: data.expires_at as string,
      createdAt: data.created_at as string,
    };
  }

  async updateQrToken(
    token: string,
    patch: Partial<Pick<QrUploadToken, 'uploadedPhotoUrls' | 'consumed'>>,
  ): Promise<QrUploadToken | null> {
    const { data, error } = await this.admin
      .from('qr_upload_tokens')
      .update({
        ...(patch.uploadedPhotoUrls
          ? { uploaded_photo_urls: patch.uploadedPhotoUrls }
          : {}),
        ...(patch.consumed !== undefined ? { consumed: patch.consumed } : {}),
      })
      .eq('token', token)
      .select('*')
      .maybeSingle();
    if (error) throw new Error(error.message);
    if (!data) return null;
    return {
      token: data.token as string,
      studentId: data.student_id as string,
      classId: data.class_id as string,
      exerciseId: data.exercise_id as string,
      unitId: (data.unit_id as string | null) ?? undefined,
      mode: data.mode as QrUploadToken['mode'],
      maxPages: Number(data.max_pages),
      uploadedPhotoUrls: (data.uploaded_photo_urls as string[]) ?? [],
      consumed: Boolean(data.consumed),
      expiresAt: data.expires_at as string,
      createdAt: data.created_at as string,
    };
  }

  async attachPhotoToQrToken(params: {
    token: string;
    photoUrl: string;
    finalize: boolean;
    nowIso: string;
  }): Promise<
    | { ok: true; uploadedPhotoUrls: readonly string[]; consumed: boolean }
    | { ok: false; code: 'not_found' | 'expired' | 'used' | 'max_pages' }
  > {
    for (let attempt = 0; attempt < 5; attempt++) {
      const record = await this.getQrToken(params.token);
      if (!record) return { ok: false, code: 'not_found' };
      if (record.consumed) return { ok: false, code: 'used' };
      if (new Date(record.expiresAt).getTime() < new Date(params.nowIso).getTime()) {
        return { ok: false, code: 'expired' };
      }
      if (record.uploadedPhotoUrls.length >= record.maxPages) {
        return { ok: false, code: 'max_pages' };
      }
      const nextUrls = [...record.uploadedPhotoUrls, params.photoUrl];
      const consumed = params.finalize || nextUrls.length >= record.maxPages;

      const { data, error } = await this.admin
        .from('qr_upload_tokens')
        .update({ uploaded_photo_urls: nextUrls, consumed })
        .eq('token', params.token)
        .eq('consumed', false)
        .eq('uploaded_photo_urls', JSON.stringify(record.uploadedPhotoUrls))
        .select('uploaded_photo_urls, consumed')
        .maybeSingle();
      if (error) throw new Error(error.message);
      if (data) {
        return {
          ok: true,
          uploadedPhotoUrls: (data.uploaded_photo_urls as string[]) ?? nextUrls,
          consumed: Boolean(data.consumed),
        };
      }
    }
    return { ok: false, code: 'used' };
  }

  async listJepEntriesByStudent(studentId: string): Promise<JepEntry[]> {
    const { data, error } = await this.admin
      .from('jep_entries')
      .select('*')
      .eq('student_id', studentId)
      .order('created_at', { ascending: false });
    if (error) {
      // Return empty array gracefully if table not yet migrated
      return [];
    }
    return (data ?? []).map((row) => ({
      id: row.id,
      studentId: row.student_id,
      date: row.date,
      exerciseId: row.exercise_id,
      unitId: row.unit_id,
      unitLabel: row.unit_label,
      archetypeId: row.archetype_id,
      category: row.category,
      errorDescription: row.error_description,
      actionPlan: row.action_plan,
      resolved: Boolean(row.resolved),
      resolvedAt: row.resolved_at,
      createdAt: row.created_at,
    }));
  }

  async createJepEntry(input: NewJepEntryInput): Promise<JepEntry> {
    const row = {
      id: `jep-${Date.now()}-${crypto.randomBytes(3).toString('hex')}`,
      student_id: input.studentId,
      date: input.date,
      exercise_id: input.exerciseId ?? null,
      unit_id: input.unitId ?? null,
      unit_label: input.unitLabel ?? null,
      archetype_id: input.archetypeId ?? null,
      category: input.category,
      error_description: input.errorDescription,
      action_plan: input.actionPlan,
      resolved: input.resolved ?? false,
      resolved_at: input.resolvedAt ?? null,
      created_at: new Date().toISOString(),
    };
    const { data, error } = await this.admin.from('jep_entries').insert(row).select().single();
    if (error) throw new Error(error.message);
    return {
      id: data.id,
      studentId: data.student_id,
      date: data.date,
      exerciseId: data.exercise_id,
      unitId: data.unit_id,
      unitLabel: data.unit_label,
      archetypeId: data.archetype_id,
      category: data.category,
      errorDescription: data.error_description,
      actionPlan: data.action_plan,
      resolved: Boolean(data.resolved),
      resolvedAt: data.resolved_at,
      createdAt: data.created_at,
    };
  }

  async updateJepEntry(
    id: string,
    patch: Partial<Pick<JepEntry, 'resolved' | 'resolvedAt' | 'errorDescription' | 'actionPlan' | 'category'>>,
  ): Promise<JepEntry | null> {
    const updatePayload: Record<string, unknown> = {};
    if (patch.resolved !== undefined) updatePayload.resolved = patch.resolved;
    if (patch.resolvedAt !== undefined) updatePayload.resolved_at = patch.resolvedAt;
    if (patch.errorDescription !== undefined) updatePayload.error_description = patch.errorDescription;
    if (patch.actionPlan !== undefined) updatePayload.action_plan = patch.actionPlan;
    if (patch.category !== undefined) updatePayload.category = patch.category;

    const { data, error } = await this.admin
      .from('jep_entries')
      .update(updatePayload)
      .eq('id', id)
      .select()
      .maybeSingle();
    if (error || !data) return null;
    return {
      id: data.id,
      studentId: data.student_id,
      date: data.date,
      exerciseId: data.exercise_id,
      unitId: data.unit_id,
      unitLabel: data.unit_label,
      archetypeId: data.archetype_id,
      category: data.category,
      errorDescription: data.error_description,
      actionPlan: data.action_plan,
      resolved: Boolean(data.resolved),
      resolvedAt: data.resolved_at,
      createdAt: data.created_at,
    };
  }

  async deleteJepEntry(id: string, studentId: string): Promise<boolean> {
    const { error, count } = await this.admin
      .from('jep_entries')
      .delete({ count: 'exact' })
      .eq('id', id)
      .eq('student_id', studentId);
    if (error) return false;
    return (count ?? 0) > 0;
  }

  // Admin (Supabase EU path): no dedicated admin table schema is wired in this
  // demo store, so admin auth is delegated to the local JSON store when running
  // without Supabase. These stubs keep the DataStore interface satisfied.
  async authenticateAdmin(): Promise<Admin | null> {
    return null;
  }

  async getAdminById(): Promise<Admin | null> {
    return null;
  }

  async listAdmins(): Promise<Admin[]> {
    return [];
  }

  async listAllClasses(): Promise<Classroom[]> {
    return [];
  }

  async listAllStudents(): Promise<Student[]> {
    return [];
  }

  async listAllAttempts(): Promise<Attempt[]> {
    return [];
  }

  async updateTeacherBilling(
    teacherId: string,
    patch: Partial<
      Pick<
        Teacher,
        | 'schoolId'
        | 'subscriptionStatus'
        | 'plan'
        | 'stripeCustomerId'
        | 'stripeSubscriptionId'
        | 'currentPeriodEnd'
      >
    >,
  ): Promise<Teacher | null> {
    const payload: Record<string, unknown> = {};
    if (patch.schoolId !== undefined) payload.school_id = patch.schoolId;
    if (patch.subscriptionStatus !== undefined)
      payload.subscription_status = patch.subscriptionStatus;
    if (patch.plan !== undefined) payload.plan = patch.plan;
    if (patch.stripeCustomerId !== undefined)
      payload.stripe_customer_id = patch.stripeCustomerId;
    if (patch.stripeSubscriptionId !== undefined)
      payload.stripe_subscription_id = patch.stripeSubscriptionId;
    if (patch.currentPeriodEnd !== undefined)
      payload.current_period_end = patch.currentPeriodEnd;
    const { data, error } = await this.admin
      .from('teachers')
      .update(payload)
      .eq('id', teacherId)
      .select('*')
      .maybeSingle();
    if (error || !data) return null;
    return this.mapTeacher(data);
  }

  async updateStudentBilling(
    studentId: string,
    patch: Partial<
      Pick<
        Student,
        | 'billingType'
        | 'subscriptionStatus'
        | 'plan'
        | 'email'
        | 'level'
        | 'stripeCustomerId'
        | 'stripeSubscriptionId'
        | 'currentPeriodEnd'
      >
    >,
  ): Promise<Student | null> {
    const payload: Record<string, unknown> = {};
    if (patch.billingType !== undefined) payload.billing_type = patch.billingType;
    if (patch.subscriptionStatus !== undefined)
      payload.subscription_status = patch.subscriptionStatus;
    if (patch.plan !== undefined) payload.plan = patch.plan;
    if (patch.email !== undefined) payload.email = patch.email;
    if (patch.level !== undefined) payload.level = patch.level;
    if (patch.stripeCustomerId !== undefined)
      payload.stripe_customer_id = patch.stripeCustomerId;
    if (patch.stripeSubscriptionId !== undefined)
      payload.stripe_subscription_id = patch.stripeSubscriptionId;
    if (patch.currentPeriodEnd !== undefined)
      payload.current_period_end = patch.currentPeriodEnd;
    const { data, error } = await this.admin
      .from('students')
      .update(payload)
      .eq('id', studentId)
      .select('*')
      .maybeSingle();
    if (error || !data) return null;
    return this.mapStudent(data);
  }

  private mapSchool(row: Record<string, unknown>): School {
    return {
      id: row.id as string,
      name: row.name as string,
      city: (row.city as string | null) ?? '',
      rne: (row.rne as string | null) ?? undefined,
      contactEmail: row.contact_email as string,
      inviteCode: row.invite_code as string,
      licenseStatus: (row.license_status as SubscriptionStatus) ?? 'active',
      maxStudents: Number(row.max_students ?? 200),
      maxTeachers: Number(row.max_teachers ?? 15),
      expiresAt: (row.expires_at as string | null) ?? undefined,
      createdAt: row.created_at as string,
    };
  }

  async listSchools(): Promise<School[]> {
    const { data, error } = await this.admin
      .from('schools')
      .select('*')
      .order('created_at', { ascending: false });
    if (error || !data) return [];
    return data.map((r) => this.mapSchool(r));
  }

  async getSchoolById(id: string): Promise<School | null> {
    const { data } = await this.admin
      .from('schools')
      .select('*')
      .eq('id', id)
      .maybeSingle();
    if (!data) return null;
    return this.mapSchool(data);
  }

  async getSchoolByInviteCode(code: string): Promise<School | null> {
    const { data } = await this.admin
      .from('schools')
      .select('*')
      .ilike('invite_code', code.trim())
      .maybeSingle();
    if (!data) return null;
    return this.mapSchool(data);
  }

  async createSchool(input: Omit<School, 'id' | 'createdAt'>): Promise<School> {
    const { data, error } = await this.admin
      .from('schools')
      .insert({
        name: input.name,
        city: input.city,
        rne: input.rne ?? null,
        contact_email: input.contactEmail,
        invite_code: input.inviteCode.trim().toUpperCase(),
        license_status: input.licenseStatus,
        max_students: input.maxStudents,
        max_teachers: input.maxTeachers,
        expires_at: input.expiresAt ?? null,
      })
      .select('*')
      .single();
    if (error || !data) throw new Error(error?.message ?? 'Impossible de créer l’établissement.');
    return this.mapSchool(data);
  }

  async updateSchoolLicense(
    id: string,
    patch: Partial<Pick<School, 'licenseStatus' | 'maxStudents' | 'maxTeachers' | 'expiresAt'>>,
  ): Promise<School | null> {
    const payload: Record<string, unknown> = {};
    if (patch.licenseStatus !== undefined) payload.license_status = patch.licenseStatus;
    if (patch.maxStudents !== undefined) payload.max_students = patch.maxStudents;
    if (patch.maxTeachers !== undefined) payload.max_teachers = patch.maxTeachers;
    if (patch.expiresAt !== undefined) payload.expires_at = patch.expiresAt;
    const { data, error } = await this.admin
      .from('schools')
      .update(payload)
      .eq('id', id)
      .select('*')
      .maybeSingle();
    if (error || !data) return null;
    return this.mapSchool(data);
  }

  async ensureIndividualClassForLevel(level: ExamLevel): Promise<Classroom> {
    const codeByLevel: Record<ExamLevel, { code: string; name: string }> = {
      bac: { code: 'INDIV-TERM', name: 'Accès Individuel — Terminale Spé' },
      premiere_gen: { code: 'INDIV-1G', name: 'Accès Individuel — 1ère Générale' },
      premiere_techno: { code: 'INDIV-1T', name: 'Accès Individuel — 1ère Techno' },
      brevet: { code: 'INDIV-3E', name: 'Accès Individuel — 3ème Brevet' },
    };
    const spec = codeByLevel[level];
    const existing = await this.getClassByCode(spec.code);
    if (existing) return existing;
    const { data: teachers } = await this.admin
      .from('teachers')
      .select('id')
      .limit(1);
    let ownerId = teachers?.[0]?.id as string | undefined;
    if (!ownerId) {
      const createdTeacher = await this.createTeacher(
        'system-indiv@examath.org',
        'Coach Maths — Accès Individuel',
        crypto.randomUUID(),
      );
      ownerId = createdTeacher.id;
    }
    const { data, error } = await this.admin
      .from('classes')
      .insert({
        teacher_id: ownerId,
        name: spec.name,
        code: spec.code,
        level,
        hourly_quota_per_student: 40,
      })
      .select('*')
      .single();
    if (error || !data) throw new Error(error?.message ?? 'Failed to ensure individual class');
    return {
      id: data.id as string,
      teacherId: data.teacher_id as string,
      name: data.name as string,
      code: data.code as string,
      hourlyQuotaPerStudent: Number(data.hourly_quota_per_student),
      createdAt: data.created_at as string,
    };
  }

  async createSchoolQuoteRequest(
    input: Omit<SchoolQuoteRequest, 'id' | 'status' | 'createdAt'>,
  ): Promise<SchoolQuoteRequest> {
    const { data, error } = await this.admin
      .from('school_quote_requests')
      .insert({
        school_name: input.schoolName,
        contact_name: input.contactName,
        contact_email: input.contactEmail,
        phone: input.phone ?? null,
        student_count: input.studentCount,
        notes: input.notes ?? null,
      })
      .select('*')
      .single();
    if (error || !data) throw new Error(error?.message ?? 'Failed to create quote request');
    return {
      id: data.id as string,
      schoolName: data.school_name as string,
      contactName: data.contact_name as string,
      contactEmail: data.contact_email as string,
      phone: (data.phone as string | null) ?? undefined,
      studentCount: Number(data.student_count),
      notes: (data.notes as string | null) ?? undefined,
      status: data.status as SchoolQuoteRequest['status'],
      createdAt: data.created_at as string,
    };
  }

  async listSchoolQuoteRequests(): Promise<SchoolQuoteRequest[]> {
    const { data, error } = await this.admin
      .from('school_quote_requests')
      .select('*')
      .order('created_at', { ascending: false });
    if (error || !data) return [];
    return data.map((r) => ({
      id: r.id as string,
      schoolName: r.school_name as string,
      contactName: r.contact_name as string,
      contactEmail: r.contact_email as string,
      phone: (r.phone as string | null) ?? undefined,
      studentCount: Number(r.student_count),
      notes: (r.notes as string | null) ?? undefined,
      status: r.status as SchoolQuoteRequest['status'],
      createdAt: r.created_at as string,
    }));
  }
}
