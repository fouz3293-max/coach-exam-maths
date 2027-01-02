import type {
  AiEvaluation,
  Archetype,
  Assignment,
  Attempt,
  Classroom,
  Exercise,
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
} from '@/domain/types';

export type NewAttemptInput = Omit<Attempt, 'id' | 'createdAt' | 'updatedAt'>;
export type NewAssignmentInput = Omit<Assignment, 'id' | 'createdAt'>;
export type NewRemediationInput = Omit<RemediationItem, 'id'>;
export type NewJepEntryInput = Omit<JepEntry, 'id' | 'createdAt'>;

export interface DataStore {
  // Teachers
  authenticateTeacher(email: string, password: string): Promise<Teacher | null>;
  getTeacherById(id: string): Promise<Teacher | null>;
  listTeachers(): Promise<Teacher[]>;
  createTeacher(email: string, name: string, password: string): Promise<Teacher>;
  getTeacherByEmail(email: string): Promise<Teacher | null>;
  updateTeacherBilling(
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
  ): Promise<Teacher | null>;
  updateStudentBilling(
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
  ): Promise<Student | null>;

  // Schools & Quotes
  listSchools(): Promise<School[]>;
  getSchoolById(id: string): Promise<School | null>;
  getSchoolByInviteCode(code: string): Promise<School | null>;
  createSchool(input: Omit<School, 'id' | 'createdAt'>): Promise<School>;
  updateSchoolLicense(
    id: string,
    patch: Partial<Pick<School, 'licenseStatus' | 'maxStudents' | 'maxTeachers' | 'expiresAt'>>,
  ): Promise<School | null>;
  ensureIndividualClassForLevel(level: ExamLevel): Promise<Classroom>;
  createSchoolQuoteRequest(
    input: Omit<SchoolQuoteRequest, 'id' | 'status' | 'createdAt'>,
  ): Promise<SchoolQuoteRequest>;
  listSchoolQuoteRequests(): Promise<SchoolQuoteRequest[]>;

  // Admin
  authenticateAdmin(email: string, password: string): Promise<Admin | null>;
  getAdminById(id: string): Promise<Admin | null>;
  listAdmins(): Promise<Admin[]>;

  // All-data (admin only)
  listAllClasses(): Promise<Classroom[]>;
  listAllStudents(): Promise<Student[]>;
  listAllAttempts(): Promise<Attempt[]>;

  // Classes & Students
  listClassesByTeacher(teacherId: string): Promise<Classroom[]>;
  getClassById(classId: string): Promise<Classroom | null>;
  getClassByCode(code: string): Promise<Classroom | null>;
  createClass(teacherId: string, name: string, hourlyQuotaPerStudent?: number): Promise<Classroom>;
  purgeClass(classId: string, teacherId: string): Promise<boolean>;

  listStudentsByClass(classId: string): Promise<Student[]>;
  getStudentById(studentId: string): Promise<Student | null>;
  bulkCreateStudents(classId: string, names: readonly string[]): Promise<Student[]>;
  registerStudentWithPin(classId: string, displayName: string, pin: string): Promise<Student>;
  updateStudentPassword(
    studentId: string,
    passwordHash: string,
    mustChangePassword: boolean,
  ): Promise<Student | null>;
  resetStudentPin(studentId: string): Promise<Student | null>;
  authenticateStudent(classCode: string, identifier: string, pin: string): Promise<Student | null>;

  // Archetypes (editable rubrics)
  listArchetypes(): Promise<Archetype[]>;
  getArchetypeById(id: string): Promise<Archetype | null>;
  updateArchetype(archetype: Archetype): Promise<Archetype>;

  // Exercises (Annales bank)
  listExercises(): Promise<Exercise[]>;
  getExerciseById(id: string): Promise<Exercise | null>;
  upsertExercise(exercise: Exercise): Promise<Exercise>;

  // Attempts
  createAttempt(input: NewAttemptInput): Promise<Attempt>;
  getAttemptById(id: string): Promise<Attempt | null>;
  listAttemptsByStudent(studentId: string): Promise<Attempt[]>;
  listAttemptsByClass(classId: string): Promise<Attempt[]>;
  updateAttemptGrading(
    attemptId: string,
    patch: {
      status: GradingStatus;
      aiEvaluation?: AiEvaluation;
      errorMessage?: string;
    },
  ): Promise<Attempt | null>;
  applyTeacherOverride(attemptId: string, override: TeacherOverride): Promise<Attempt | null>;

  // Grading Jobs
  createGradingJob(attemptId: string, studentId: string): Promise<GradingJob>;
  getGradingJobById(jobId: string): Promise<GradingJob | null>;
  updateGradingJob(
    jobId: string,
    patch: Partial<Pick<GradingJob, 'status' | 'attemptsCount' | 'lastError'>>,
  ): Promise<GradingJob | null>;
  countRecentJobsForStudent(studentId: string, sinceIso: string): Promise<number>;

  // Remediation Queue
  listRemediationByStudent(studentId: string): Promise<RemediationItem[]>;
  addRemediationItems(items: readonly NewRemediationInput[]): Promise<RemediationItem[]>;
  completeRemediationItems(ids: readonly string[], completedAt: string): Promise<void>;

  // Assignments
  listAssignmentsByClass(classId: string): Promise<Assignment[]>;
  getAssignmentById(id: string): Promise<Assignment | null>;
  createAssignment(input: NewAssignmentInput): Promise<Assignment>;

  // Photos (private copies storage)
  saveCopyPhoto(params: {
    studentId: string;
    buffer: Buffer;
    mimeType: string;
  }): Promise<string>;
  readCopyPhoto(photoUrl: string): Promise<{ buffer: Buffer; mimeType: string } | null>;

  // QR Upload Tokens (single-use 10-min TTL)
  createQrToken(token: QrUploadToken): Promise<QrUploadToken>;
  getQrToken(token: string): Promise<QrUploadToken | null>;
  updateQrToken(
    token: string,
    patch: Partial<Pick<QrUploadToken, 'uploadedPhotoUrls' | 'consumed'>>,
  ): Promise<QrUploadToken | null>;
  attachPhotoToQrToken(params: {
    token: string;
    photoUrl: string;
    finalize: boolean;
    nowIso: string;
  }): Promise<
    | { ok: true; uploadedPhotoUrls: readonly string[]; consumed: boolean }
    | { ok: false; code: 'not_found' | 'expired' | 'used' | 'max_pages' }
  >;

  // JEP (Journal d'Erreurs et de Progrès)
  listJepEntriesByStudent(studentId: string): Promise<JepEntry[]>;
  createJepEntry(input: NewJepEntryInput): Promise<JepEntry>;
  updateJepEntry(
    id: string,
    patch: Partial<Pick<JepEntry, 'resolved' | 'resolvedAt' | 'errorDescription' | 'actionPlan' | 'category'>>,
  ): Promise<JepEntry | null>;
  deleteJepEntry(id: string, studentId: string): Promise<boolean>;
}
