import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { DEFAULT_ARCHETYPES } from '@/domain/archetypes';
import { SEED_EXERCISES } from '@/lib/generic/seed-bank';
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
import type {
  DataStore,
  NewAssignmentInput,
  NewAttemptInput,
  NewRemediationInput,
  NewJepEntryInput,
} from './types';

interface LocalDatabaseState {
  teachers: Teacher[];
  admins: Admin[];
  classes: Classroom[];
  students: Student[];
  archetypes: Archetype[];
  exercises: Exercise[];
  attempts: Attempt[];
  gradingJobs: GradingJob[];
  remediationItems: RemediationItem[];
  assignments: Assignment[];
  qrTokens: QrUploadToken[];
  jepEntries?: JepEntry[];
  schools?: School[];
  schoolQuoteRequests?: SchoolQuoteRequest[];
}

export function hashPassword(password: string): string {
  return crypto.createHash('sha256').update(`bac-maths-generic::${password}`).digest('hex');
}

export function hashPasswordLegacy(password: string): string {
  return crypto.createHash('sha256').update(`bac-maths-apmep::${password}`).digest('hex');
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

function generatePin(): string {
  return String(crypto.randomInt(1000, 10000));
}

function generateClassCode(name: string): string {
  const prefix = name
    .toUpperCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^A-Z0-9]+/g, '')
    .slice(0, 6) || 'TERM';
  return `${prefix}-${crypto.randomInt(10, 99)}`;
}

function createInitialDemoState(): LocalDatabaseState {
  const now = new Date().toISOString();
  const twoDaysAgo = new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString();
  const oneDayAgo = new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString();

  const teacherId = 'teacher-demo-1';
  const classId = 'cls-demo-1';

  const students: Student[] = [
    {
      id: 'stu-demo-1',
      classId,
      identifier: 'lucas',
      displayName: 'Lucas M.',
      pin: '1234',
      createdAt: twoDaysAgo,
    },
    {
      id: 'stu-demo-2',
      classId,
      identifier: 'sarah',
      displayName: 'Sarah B.',
      pin: '2345',
      createdAt: twoDaysAgo,
    },
    {
      id: 'stu-demo-3',
      classId,
      identifier: 'yanis',
      displayName: 'Yanis K.',
      pin: '3456',
      createdAt: twoDaysAgo,
    },
    {
      id: 'stu-demo-4',
      classId,
      identifier: 'emma',
      displayName: 'Emma L.',
      pin: '4567',
      createdAt: twoDaysAgo,
    },
    {
      id: 'stu-brevet-1',
      classId: 'cls-demo-2',
      identifier: 'camille',
      displayName: 'Camille R. (3e)',
      pin: '1111',
      createdAt: twoDaysAgo,
    },
    {
      id: 'stu-brevet-2',
      classId: 'cls-demo-2',
      identifier: 'nathan',
      displayName: 'Nathan B. (3e)',
      pin: '2222',
      createdAt: twoDaysAgo,
    },
    {
      id: 'stu-1g-1',
      classId: 'cls-demo-3',
      identifier: 'clara1g',
      displayName: 'Clara M. (1ère G)',
      pin: '1234',
      createdAt: twoDaysAgo,
    },
    {
      id: 'stu-1t-1',
      classId: 'cls-demo-4',
      identifier: 'ines1t',
      displayName: 'Inès T. (1ère Techno)',
      pin: '1234',
      createdAt: twoDaysAgo,
    },
  ];

  // Realistic initial attempts so teacher heatmap & student dashboard are immediately rich
  const attempts: Attempt[] = [
    {
      id: 'att-demo-1',
      studentId: 'stu-demo-1',
      classId,
      exerciseId: 'generic-2024-metropole-j1-ex2',
      unitId: 'generic-2024-metropole-j1-ex2-u1',
      mode: 'step_by_step',
      modality: 'online',
      onlineAnswer:
        "1.a) Pour tout $n \\in \\mathbb{N}$, $v_{n+1} = u_{n+1} - 6 = 0{,}8\\,u_n + 1{,}2 - 6 = 0{,}8\\,u_n - 4{,}8 = 0{,}8(u_n - 6) = 0{,}8\\,v_n$.\nAinsi, la suite $(v_n)$ est géométrique de raison $q = 0{,}8$ et de premier terme $v_0 = u_0 - 6 = 2 - 6 = -4$.\n\n1.b) Pour tout $n \\in \\mathbb{N}$, $v_n = v_0 \\times q^n = -4 \\times 0{,}8^n$.\nOr $v_n = u_n - 6$, donc $u_n = v_n + 6 = 6 - 4 \\times 0{,}8^n$.\n\n1.c) Comme $-1 < 0{,}8 < 1$, on a $\\lim_{n \\to +\\infty} 0{,}8^n = 0$, d'où $\\lim_{n \\to +\\infty} u_n = 6$ (soit $6\\,000$ abonnés à long terme).",
      photoUrls: [],
      hintsUsedCount: 0,
      scaffoldUsed: false,
      durationSeconds: 420,
      isLate: false,
      status: 'graded',
      unitSnapshots: [],
      aiEvaluation: {
        legibility: 'clear',
        transcription:
          "1.a) Pour tout $n \\in \\mathbb{N}$, $v_{n+1} = 0{,}8(u_n - 6) = 0{,}8\\,v_n$ ; $q = 0{,}8$ et $v_0 = -4$.\n1.b) $v_n = -4 \\times 0{,}8^n$ puis $u_n = 6 - 4 \\times 0{,}8^n$.\n1.c) Comme $-1 < 0{,}8 < 1$, $\\lim_{n \\to +\\infty} 0{,}8^n = 0$, d'où $\\lim_{n \\to +\\infty} u_n = 6$.",
        totalScorePoints: 2.5,
        totalMaxPoints: 2.5,
        scorePercent: 100,
        overallFeedback:
          'Rédaction rigoureuse et complète conforme aux attendus du Bac : factorisation explicite, expression de $v_n$ avant $u_n$, justification de $\\lim_{n \\to +\\infty} 0{,}8^n = 0$ et interprétation.',
        modelUsed: 'demo-seed',
        gradedAt: twoDaysAgo,
        unitEvaluations: [
          {
            unitId: 'generic-2024-metropole-j1-ex2-u1',
            unitLabel: 'Questions 1a–1c',
            archetypeId: 'suites_aux_geom',
            scorePoints: 2.5,
            maxPoints: 2.5,
            scorePercent: 100,
            criteriaVerdicts: [
              { criterionId: 'c1', label: 'Calcul rigoureux de $v_{n+1}$ en fonction de $v_n$ pour tout $n$', met: true, blocking: true, comment: 'Factorisation $0{,}8(u_n - 6)$ explicite.' },
              { criterionId: 'c2', label: 'Raison $q$ et premier terme $v_0$ identifiés', met: true, blocking: true, comment: '$q = 0{,}8$ et $v_0 = -4$ bien calculés.' },
              { criterionId: 'c3', label: 'Expression de $v_n$ puis $u_n$ en fonction de $n$', met: true, blocking: true, comment: '$v_n = -4 \\times 0{,}8^n$ écrit avant $u_n$.' },
              { criterionId: 'c4', label: 'Justification de la limite de $q^n$ puis de $u_n$', met: true, blocking: false, comment: '$-1 < 0{,}8 < 1 \\Rightarrow \\lim_{n\\to+\\infty} 0{,}8^n = 0$.' },
            ],
            errorCodes: [],
            feedback: 'Méthode Bac parfaitement maîtrisée.',
          },
        ],
      },
      createdAt: twoDaysAgo,
      updatedAt: twoDaysAgo,
    },
    {
      id: 'att-demo-2',
      studentId: 'stu-demo-1',
      classId,
      exerciseId: 'generic-2024-centres-etrangers-j1-ex1',
      unitId: 'generic-2024-ce-j1-ex1-u1',
      mode: 'step_by_step',
      modality: 'online',
      onlineAnswer:
        'Supposons pour tout n que 1 ≤ u_n ≤ u_{n+1} ≤ 3. Alors f(1) ≤ f(u_n) ≤ f(u_{n+1}) ≤ f(3) donc 1 ≤ u_{n+1} ≤ u_{n+2} ≤ 3.',
      photoUrls: [],
      hintsUsedCount: 0,
      scaffoldUsed: false,
      durationSeconds: 360,
      isLate: false,
      status: 'graded',
      unitSnapshots: [],
      aiEvaluation: {
        legibility: 'clear',
        transcription: 'Supposons pour tout n que 1 ≤ u_n ≤ u_{n+1} ≤ 3...',
        totalScorePoints: 0.9,
        totalMaxPoints: 2.5,
        scorePercent: 36,
        overallFeedback:
          'Attention : initialisation oubliée, hypothèse formulée « pour tout n », et croissance de f non citée.',
        modelUsed: 'demo-seed',
        gradedAt: oneDayAgo,
        unitEvaluations: [
          {
            unitId: 'generic-2024-ce-j1-ex1-u1',
            unitLabel: 'Question 1',
            archetypeId: 'suites_rec_type3',
            scorePoints: 0.9,
            maxPoints: 2.5,
            scorePercent: 36,
            criteriaVerdicts: [
              { criterionId: 'c1', label: 'Énoncé clair de P(n)', met: true, blocking: false, comment: 'Implicite mais compréhensible.' },
              { criterionId: 'c2', label: 'Initialisation vérifiée au premier rang', met: false, blocking: true, comment: 'Initialisation absente.' },
              { criterionId: 'c3', label: 'Hypothèse quantifiée à un rang k fixé', met: false, blocking: true, comment: 'Ne pas écrire « pour tout n ».' },
              { criterionId: 'c4', label: 'Utilisation explicite du sens de variation de f', met: false, blocking: true, comment: 'Il faut citer que f est croissante sur [1 ; 3].' },
              { criterionId: 'c5', label: 'Conclusion par principe de récurrence', met: false, blocking: false, comment: 'Conclusion absente.' },
            ],
            errorCodes: ['REC_NO_INIT', 'REC_QUANTIF_ALL_N', 'REC_MISSING_MONOTONY_F'],
            feedback: 'Reprends la structure canonique de récurrence Type 3.',
          },
        ],
      },
      createdAt: oneDayAgo,
      updatedAt: oneDayAgo,
    },
    {
      id: 'att-demo-3',
      studentId: 'stu-demo-2',
      classId,
      exerciseId: 'generic-2024-metropole-j2-ex1',
      unitId: 'generic-2024-met-j2-ex1-u2',
      mode: 'step_by_step',
      modality: 'online',
      onlineAnswer:
        'f est strictement décroissante sur [0;+∞[, f(0)=1 et lim f = 0. Comme 0,5 ∈ ]0;1], il existe une unique solution α.',
      photoUrls: [],
      hintsUsedCount: 0,
      scaffoldUsed: false,
      durationSeconds: 290,
      isLate: false,
      status: 'graded',
      unitSnapshots: [],
      aiEvaluation: {
        legibility: 'clear',
        transcription: 'f est strictement décroissante... unique solution α.',
        totalScorePoints: 1.0,
        totalMaxPoints: 1.5,
        scorePercent: 67,
        overallFeedback:
          'Bon raisonnement TVI mais l’hypothèse de continuité de f a été oubliée.',
        modelUsed: 'demo-seed',
        gradedAt: oneDayAgo,
        unitEvaluations: [
          {
            unitId: 'generic-2024-met-j2-ex1-u2',
            unitLabel: 'Question 2',
            archetypeId: 'analyse_tvi',
            scorePoints: 1.0,
            maxPoints: 1.5,
            scorePercent: 67,
            criteriaVerdicts: [
              { criterionId: 'c1', label: 'Continuité de f justifiée', met: false, blocking: true, comment: 'Oubli de citer la continuité.' },
              { criterionId: 'c2', label: 'Stricte monotonie précisée', met: true, blocking: true, comment: 'Correct.' },
              { criterionId: 'c3', label: 'Cible 0,5 dans l’intervalle image', met: true, blocking: true, comment: 'Correct.' },
              { criterionId: 'c4', label: 'Conclusion existence + unicité', met: true, blocking: false, comment: 'Correct.' },
            ],
            errorCodes: ['TVI_NO_CONTINUITY'],
            feedback: 'Pense systématiquement aux 3 mots-clés : continue, strictement monotone, valeur intermédiaire.',
          },
        ],
      },
      createdAt: oneDayAgo,
      updatedAt: oneDayAgo,
    },
  ];

  const remediationItems: RemediationItem[] = [
    {
      id: 'rem-demo-1',
      studentId: 'stu-demo-1',
      archetypeId: 'suites_rec_type3',
      exerciseId: 'generic-2023-polynesie-j1-ex2',
      unitId: 'generic-2023-poly-j1-ex2-u1',
      reason: 'blocking_criterion',
      reviewStage: 0,
      dueAt: oneDayAgo,
      createdAt: oneDayAgo,
    },
  ];

  const assignments: Assignment[] = [
    {
      id: 'asg-demo-1',
      teacherId,
      classId,
      title: 'Série Bac Suites : Récurrence Type 3 & Suite géométrique',
      targetType: 'archetypes',
      mode: 'step_by_step',
      archetypeIds: ['suites_rec_type3', 'suites_aux_geom'],
      targetUnitIds: [
        'generic-2024-ce-j1-ex1-u1',
        'generic-2024-an-j1-ex3-u2',
      ],
      studentIds: [],
      dueAt: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString(),
      blockAfterDueDate: false,
      createdAt: twoDaysAgo,
    },
  ];

  return {
    schools: [
      {
        id: 'school-demo-1',
        name: 'Lycée Pilote Démo',
        city: 'Paris',
        contactEmail: 'direction@lycee.fr',
        inviteCode: 'LYCEE-DEMO-26',
        licenseStatus: 'active',
        maxStudents: 500,
        maxTeachers: 25,
        createdAt: now,
      },
    ],
    schoolQuoteRequests: [],
    teachers: [
      {
        id: teacherId,
        email: 'prof@lycee.fr',
        name: 'Prof. Mathématiques (Bac & Brevet)',
        passwordHash: hashPassword('demo1234'),
        schoolId: 'school-demo-1',
        subscriptionStatus: 'active',
        plan: 'school_license',
        createdAt: now,
      },
    ],
    admins: [
      {
        id: 'admin-demo-1',
        email: 'admin@lycee.fr',
        name: 'Administrateur Système',
        passwordHash: hashPassword('admin1234'),
        createdAt: now,
      },
    ],
    classes: [
      {
        id: classId,
        teacherId,
        name: 'Terminale Spé G1',
        code: 'TERM-G1',
        hourlyQuotaPerStudent: 20,
        createdAt: twoDaysAgo,
      },
      {
        id: 'cls-demo-2',
        teacherId,
        name: '3ème Brevet G1',
        code: '3E-G1',
        hourlyQuotaPerStudent: 20,
        createdAt: twoDaysAgo,
      },
      {
        id: 'cls-demo-3',
        teacherId,
        name: 'Première Générale 1',
        code: '1G-1',
        hourlyQuotaPerStudent: 20,
        createdAt: twoDaysAgo,
      },
      {
        id: 'cls-demo-4',
        teacherId,
        name: 'Première Techno STMG',
        code: '1T-STMG',
        hourlyQuotaPerStudent: 20,
        createdAt: twoDaysAgo,
      },
    ],
    students,
    archetypes: [...DEFAULT_ARCHETYPES],
    exercises: [...SEED_EXERCISES],
    attempts,
    gradingJobs: [],
    remediationItems,
    assignments,
    qrTokens: [],
    jepEntries: [],
  };
}

const MAX_MEMORY_UPLOAD_ENTRIES = 32;
const MAX_MEMORY_UPLOAD_BYTES = 64 * 1024 * 1024;

function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  return Promise.race([
    promise,
    new Promise<never>((_, reject) =>
      setTimeout(() => reject(new Error(`Timeout after ${ms}ms`)), ms),
    ),
  ]);
}

export class LocalJsonDataStore implements DataStore {
  private storePath: string;
  private uploadsDir: string;
  private memoryState: LocalDatabaseState | null = null;
  private useNetlifyBlobs: boolean;
  private readonly memoryUploads = new Map<
    string,
    { buffer: Buffer; mimeType: string }
  >();
  private memoryUploadBytes = 0;
  private writeLock: Promise<void> = Promise.resolve();

  constructor(dataDir?: string, fallbackDir?: string) {
    this.useNetlifyBlobs = !dataDir && Boolean(process.env.NETLIFY_BLOBS_CONTEXT);

    const preferredBaseDir = dataDir ?? path.join(process.cwd(), '.local-data');
    const secondaryBaseDir =
      fallbackDir ?? path.join(os.tmpdir(), 'bac-maths-local-data');

    this.storePath = path.join(preferredBaseDir, 'store.json');
    this.uploadsDir = path.join(preferredBaseDir, 'uploads');

    if (!this.tryInitializeOnDisk(preferredBaseDir)) {
      if (!this.tryInitializeOnDisk(secondaryBaseDir)) {
        // Pure edge / read-only worker runtime where neither cwd nor /tmp is writable
        this.memoryState = createInitialDemoState();
      }
    }
  }

  private tryInitializeOnDisk(baseDir: string): boolean {
    try {
      const uploadsDir = path.join(baseDir, 'uploads');
      const storePath = path.join(baseDir, 'store.json');
      fs.mkdirSync(uploadsDir, { recursive: true, mode: 0o700 });

      if (
        fs.lstatSync(baseDir).isSymbolicLink() ||
        fs.lstatSync(uploadsDir).isSymbolicLink()
      ) {
        return false;
      }

      // Probe real write permission in both baseDir and uploadsDir
      const suffix = `.probe-${process.pid}-${crypto.randomBytes(4).toString('hex')}`;
      const baseProbe = path.join(baseDir, suffix);
      const uploadProbe = path.join(uploadsDir, suffix);
      fs.writeFileSync(baseProbe, 'ok', { encoding: 'utf8', mode: 0o600 });
      fs.unlinkSync(baseProbe);
      fs.writeFileSync(uploadProbe, 'ok', { encoding: 'utf8', mode: 0o600 });
      fs.unlinkSync(uploadProbe);

      this.storePath = storePath;
      this.uploadsDir = uploadsDir;

      if (!fs.existsSync(this.storePath)) {
        const initial = createInitialDemoState();
        fs.writeFileSync(this.storePath, JSON.stringify(initial), {
          encoding: 'utf8',
          mode: 0o600,
        });
      } else {
        const current = this.readStateFromDisk();
        const existingArchIds = new Set(current.archetypes.map((a) => a.id));
        const missingArchs = DEFAULT_ARCHETYPES.filter((a) => !existingArchIds.has(a.id));
        if (missingArchs.length > 0) {
          current.archetypes.push(...missingArchs);
        }
        const seedMap = new Map(SEED_EXERCISES.map((e) => [e.id, e]));
        current.exercises = current.exercises.map((e) => seedMap.get(e.id) ?? e);
        const existingIds = new Set(current.exercises.map((e) => e.id));
        const missing = SEED_EXERCISES.filter((e) => !existingIds.has(e.id));
        if (missing.length > 0) {
          current.exercises.push(...missing);
        }
        const demo = createInitialDemoState();
        const existingClassIds = new Set(current.classes.map((c) => c.id));
        for (const cls of demo.classes) {
          if (!existingClassIds.has(cls.id)) {
            current.classes.push(cls);
          }
        }
        const existingStudentIds = new Set(current.students.map((s) => s.id));
        for (const stu of demo.students) {
          if (!existingStudentIds.has(stu.id)) {
            current.students.push(stu);
          }
        }
        this.writeStateToDisk(current);
      }
      return true;
    } catch {
      return false;
    }
  }

  private readStateFromDisk(): LocalDatabaseState {
    const raw = fs.readFileSync(this.storePath, 'utf8');
    return JSON.parse(raw) as LocalDatabaseState;
  }

  private writeStateToDisk(state: LocalDatabaseState): void {
    const tmp = `${this.storePath}.${process.pid}.${crypto.randomBytes(4).toString('hex')}.tmp`;
    fs.writeFileSync(tmp, JSON.stringify(state), {
      encoding: 'utf8',
      mode: 0o600,
    });
    fs.renameSync(tmp, this.storePath);
  }

  private mergeWithDefaults(partial: Partial<LocalDatabaseState>): LocalDatabaseState {
    const demo = createInitialDemoState();
    const teachers = [...(partial.teachers ?? [])];
    const teacherIds = new Set(teachers.map((t) => t.id));
    for (const t of demo.teachers) {
      if (!teacherIds.has(t.id)) teachers.push(t);
    }

    const admins = [...(partial.admins ?? [])];
    const adminIds = new Set(admins.map((a) => a.id));
    for (const a of demo.admins) {
      if (!adminIds.has(a.id)) admins.push(a);
    }

    const classes = [...(partial.classes ?? [])];
    const classIds = new Set(classes.map((c) => c.id));
    for (const c of demo.classes) {
      if (!classIds.has(c.id)) classes.push(c);
    }

    const students = [...(partial.students ?? [])];
    const studentIds = new Set(students.map((s) => s.id));
    for (const s of demo.students) {
      if (!studentIds.has(s.id)) students.push(s);
    }

    const customArchMap = new Map((partial.archetypes ?? []).map((a) => [a.id, a]));
    const archetypes = DEFAULT_ARCHETYPES.map((a) => customArchMap.get(a.id) ?? a);

    const seedExIds = new Set(SEED_EXERCISES.map((e) => e.id));
    const customExercises = (partial.exercises ?? []).filter((e) => !seedExIds.has(e.id));
    const exercises = [...SEED_EXERCISES, ...customExercises];

    return {
      teachers,
      admins,
      classes,
      students,
      archetypes,
      exercises,
      attempts: partial.attempts ?? demo.attempts,
      gradingJobs: partial.gradingJobs ?? [],
      remediationItems: partial.remediationItems ?? demo.remediationItems,
      assignments: partial.assignments ?? demo.assignments,
      qrTokens: partial.qrTokens ?? [],
      jepEntries: partial.jepEntries ?? [],
    };
  }

  private async readStateAsync(): Promise<LocalDatabaseState> {
    if (this.useNetlifyBlobs) {
      try {
        const { getStore } = await import('@netlify/blobs');
        const blobStore = getStore('coach-maths-db');
        const raw = (await withTimeout(
          blobStore.get('state.json', { type: 'json' }),
          2500,
        )) as Partial<LocalDatabaseState> | null;
        if (!raw) {
          const initial = createInitialDemoState();
          await this.writeStateAsync(initial);
          return initial;
        }
        return this.mergeWithDefaults(raw);
      } catch (err) {
        console.error('[local-store] Netlify Blobs read failed, falling back:', err);
        this.useNetlifyBlobs = false;
      }
    }
    return this.readState();
  }

  private async writeStateAsync(state: LocalDatabaseState): Promise<void> {
    if (this.useNetlifyBlobs) {
      try {
        const { getStore } = await import('@netlify/blobs');
        const blobStore = getStore('coach-maths-db');
        const seedExIds = new Set(SEED_EXERCISES.map((e) => e.id));
        const customExercises = state.exercises.filter((e) => !seedExIds.has(e.id));
        // Store compact dynamic state (without huge static seed bank) so Blob stays fast & tiny
        await withTimeout(
          blobStore.setJSON('state.json', {
            teachers: state.teachers,
            admins: state.admins,
            classes: state.classes,
            students: state.students,
            exercises: customExercises,
            attempts: state.attempts,
            gradingJobs: state.gradingJobs,
            remediationItems: state.remediationItems,
            assignments: state.assignments,
            qrTokens: state.qrTokens,
            jepEntries: state.jepEntries,
          }),
          2500,
        );
        return;
      } catch (err) {
        console.error('[local-store] Netlify Blobs write failed, falling back:', err);
        this.useNetlifyBlobs = false;
      }
    }
    this.writeState(state);
  }

  private readState(): LocalDatabaseState {
    if (this.memoryState) {
      return this.memoryState;
    }
    try {
      return this.readStateFromDisk();
    } catch {
      this.memoryState = createInitialDemoState();
      return this.memoryState;
    }
  }

  private writeState(state: LocalDatabaseState): void {
    if (this.memoryState) {
      this.memoryState = state;
      return;
    }
    try {
      this.writeStateToDisk(state);
    } catch {
      this.memoryState = state;
    }
  }

  private async mutate<T>(fn: (state: LocalDatabaseState) => T): Promise<T> {
    let result!: T;
    const next = this.writeLock.then(async () => {
      const state = await this.readStateAsync();
      result = fn(state);
      await this.writeStateAsync(state);
    });
    this.writeLock = next.catch(() => undefined);
    await next;
    return result;
  }

  async authenticateTeacher(email: string, password: string): Promise<Teacher | null> {
    const state = await this.readStateAsync();
    const normalized = email.trim().toLowerCase();
    const expectedHash = hashPassword(password);
    const legacyHash = hashPasswordLegacy(password);
    const teacher = state.teachers.find(
      (t) =>
        t.email.toLowerCase() === normalized &&
        (t.passwordHash === expectedHash || t.passwordHash === legacyHash),
    );
    if (teacher && teacher.passwordHash !== expectedHash) {
      await this.mutate((s) => {
        const idx = s.teachers.findIndex((t) => t.id === teacher.id);
        if (idx !== -1) {
          s.teachers[idx] = { ...s.teachers[idx], passwordHash: expectedHash };
        }
      });
    }
    return teacher ?? null;
  }

  async getTeacherById(id: string): Promise<Teacher | null> {
    return (await this.readStateAsync()).teachers.find((t) => t.id === id) ?? null;
  }

  async listTeachers(): Promise<Teacher[]> {
    return (await this.readStateAsync()).teachers.map((t) => ({ ...t, passwordHash: '' }));
  }

  async createTeacher(email: string, name: string, password: string): Promise<Teacher> {
    const normalizedEmail = email.trim().toLowerCase();
    const cleanName = name.trim();
    return this.mutate((state) => {
      if (state.teachers.some((t) => t.email.toLowerCase() === normalizedEmail)) {
        throw new Error('Un compte enseignant existe déjà avec cet email.');
      }
      const teacher: Teacher = {
        id: `teacher-${crypto.randomUUID()}`,
        email: normalizedEmail,
        name: cleanName,
        passwordHash: hashPassword(password),
        createdAt: new Date().toISOString(),
      };
      state.teachers.push(teacher);
      return { ...teacher, passwordHash: '' };
    });
  }

  async authenticateAdmin(email: string, password: string): Promise<Admin | null> {
    const state = await this.readStateAsync();
    const normalized = email.trim().toLowerCase();
    const expectedHash = hashPassword(password);
    const legacyHash = hashPasswordLegacy(password);
    const admin = state.admins.find(
      (a) =>
        a.email.toLowerCase() === normalized &&
        (a.passwordHash === expectedHash || a.passwordHash === legacyHash),
    );
    if (admin && admin.passwordHash !== expectedHash) {
      await this.mutate((s) => {
        const idx = s.admins.findIndex((a) => a.id === admin.id);
        if (idx !== -1) {
          s.admins[idx] = { ...s.admins[idx], passwordHash: expectedHash };
        }
      });
    }
    return admin ?? null;
  }

  async getAdminById(id: string): Promise<Admin | null> {
    return (await this.readStateAsync()).admins.find((a) => a.id === id) ?? null;
  }

  async listAdmins(): Promise<Admin[]> {
    return (await this.readStateAsync()).admins;
  }

  async listClassesByTeacher(teacherId: string): Promise<Classroom[]> {
    return (await this.readStateAsync()).classes.filter((c) => c.teacherId === teacherId);
  }

  async listAllClasses(): Promise<Classroom[]> {
    return (await this.readStateAsync()).classes;
  }

  async listAllStudents(): Promise<Student[]> {
    return (await this.readStateAsync()).students;
  }

  async listAllAttempts(): Promise<Attempt[]> {
    return (await this.readStateAsync()).attempts;
  }

  async getClassById(classId: string): Promise<Classroom | null> {
    return (await this.readStateAsync()).classes.find((c) => c.id === classId) ?? null;
  }

  async getClassByCode(code: string): Promise<Classroom | null> {
    const target = code.trim().toUpperCase();
    return (await this.readStateAsync()).classes.find((c) => c.code.toUpperCase() === target) ?? null;
  }

  async createClass(
    teacherId: string,
    name: string,
    hourlyQuotaPerStudent = 20,
  ): Promise<Classroom> {
    return this.mutate((state) => {
      let code = generateClassCode(name);
      while (state.classes.some((c) => c.code === code)) {
        code = generateClassCode(name);
      }
      const cls: Classroom = {
        id: `cls-${crypto.randomUUID()}`,
        teacherId,
        name: name.trim(),
        code,
        hourlyQuotaPerStudent,
        createdAt: new Date().toISOString(),
      };
      state.classes.push(cls);
      return cls;
    });
  }

  async purgeClass(classId: string, teacherId: string): Promise<boolean> {
    let removedStudentIds: string[] = [];
    const deleted = await this.mutate((state) => {
      const idx = state.classes.findIndex(
        (c) => c.id === classId && c.teacherId === teacherId,
      );
      if (idx === -1) return false;
      state.classes.splice(idx, 1);
      removedStudentIds = state.students
        .filter((s) => s.classId === classId)
        .map((s) => s.id);
      const removedSet = new Set(removedStudentIds);
      state.students = state.students.filter((s) => s.classId !== classId);
      state.attempts = state.attempts.filter((a) => a.classId !== classId);
      state.assignments = state.assignments.filter((a) => a.classId !== classId);
      state.remediationItems = state.remediationItems.filter(
        (r) => !removedSet.has(r.studentId),
      );
      state.gradingJobs = state.gradingJobs.filter(
        (j) => !removedSet.has(j.studentId),
      );
      state.qrTokens = state.qrTokens.filter((q) => q.classId !== classId);
      return true;
    });

    // RGPD: physically delete uploaded copy photos belonging to purged students
    if (deleted && removedStudentIds.length > 0) {
      const prefixes = removedStudentIds.map(
        (id) => `${id.replace(/[^a-zA-Z0-9_-]/g, '')}_`,
      );
      for (const [key, entry] of Array.from(this.memoryUploads.entries())) {
        if (prefixes.some((p) => key.startsWith(p))) {
          this.memoryUploads.delete(key);
          this.memoryUploadBytes = Math.max(
            0,
            this.memoryUploadBytes - entry.buffer.byteLength,
          );
        }
      }
      try {
        if (fs.existsSync(this.uploadsDir)) {
          for (const file of fs.readdirSync(this.uploadsDir)) {
            if (prefixes.some((p) => file.startsWith(p))) {
              try {
                fs.unlinkSync(path.join(this.uploadsDir, file));
              } catch (err) {
                console.error('[local-store] failed to unlink purged copy:', file, err);
              }
            }
          }
        }
      } catch (err) {
        console.error('[local-store] failed to scan uploadsDir on purgeClass:', err);
      }
    }

    return deleted;
  }

  async listStudentsByClass(classId: string): Promise<Student[]> {
    return (await this.readStateAsync()).students.filter((s) => s.classId === classId);
  }

  async getStudentById(studentId: string): Promise<Student | null> {
    return (await this.readStateAsync()).students.find((s) => s.id === studentId) ?? null;
  }

  async bulkCreateStudents(
    classId: string,
    names: readonly string[],
  ): Promise<Student[]> {
    return this.mutate((state) => {
      const existingIds = new Set(
        state.students
          .filter((s) => s.classId === classId)
          .map((s) => s.identifier.toLowerCase()),
      );
      const created: Student[] = [];
      for (const rawName of names) {
        const displayName = rawName.trim();
        if (!displayName) continue;
        const base = normalizeIdentifier(displayName) || 'eleve';
        let identifier = base;
        let suffix = 2;
        while (existingIds.has(identifier)) {
          identifier = `${base}${suffix}`;
          suffix += 1;
        }
        existingIds.add(identifier);
        const student: Student = {
          id: `stu-${crypto.randomUUID()}`,
          classId,
          identifier,
          displayName,
          pin: generatePin(),
          createdAt: new Date().toISOString(),
        };
        state.students.push(student);
        created.push(student);
      }
      return created;
    });
  }

  async registerStudentWithPin(
    classId: string,
    displayName: string,
    pin: string,
  ): Promise<Student> {
    return this.mutate((state) => {
      const cleanName = displayName.trim();
      const existingIds = new Set(
        state.students
          .filter((s) => s.classId === classId)
          .map((s) => s.identifier.toLowerCase()),
      );
      const base = normalizeIdentifier(cleanName) || 'eleve';
      let identifier = base;
      let suffix = 2;
      while (existingIds.has(identifier)) {
        identifier = `${base}${suffix}`;
        suffix += 1;
      }
      const student: Student = {
        id: `stu-${crypto.randomUUID()}`,
        classId,
        identifier,
        displayName: cleanName,
        pin,
        createdAt: new Date().toISOString(),
      };
      state.students.push(student);
      return student;
    });
  }

  async resetStudentPin(studentId: string): Promise<Student | null> {
    return this.mutate((state) => {
      const idx = state.students.findIndex((s) => s.id === studentId);
      if (idx === -1) return null;
      const updated: Student = { ...state.students[idx], pin: generatePin() };
      state.students[idx] = updated;
      return updated;
    });
  }

  async authenticateStudent(
    classCode: string,
    identifier: string,
    pin: string,
  ): Promise<Student | null> {
    const state = await this.readStateAsync();
    const targetCode = classCode.trim().toUpperCase();
    const cls = state.classes.find((c) => c.code.toUpperCase() === targetCode);
    if (!cls) return null;
    const normInput = normalizeIdentifier(identifier);
    const trimmedInput = identifier.trim().toLowerCase();
    return (
      state.students.find((s) => {
        if (s.classId !== cls.id) return false;
        const idMatch =
          s.identifier.toLowerCase() === normInput ||
          s.identifier.toLowerCase() === trimmedInput ||
          s.displayName.toLowerCase() === trimmedInput;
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
    return this.mutate((state) => {
      const idx = state.students.findIndex((s) => s.id === studentId);
      if (idx === -1) return null;
      const updated: Student = {
        ...state.students[idx],
        passwordHash,
        mustChangePassword,
      };
      state.students[idx] = updated;
      return updated;
    });
  }

  async listArchetypes(): Promise<Archetype[]> {
    return (await this.readStateAsync()).archetypes;
  }

  async getArchetypeById(id: string): Promise<Archetype | null> {
    return (await this.readStateAsync()).archetypes.find((a) => a.id === id) ?? null;
  }

  async updateArchetype(archetype: Archetype): Promise<Archetype> {
    return this.mutate((state) => {
      const idx = state.archetypes.findIndex((a) => a.id === archetype.id);
      if (idx === -1) {
        state.archetypes.push(archetype);
      } else {
        state.archetypes[idx] = archetype;
      }
      return archetype;
    });
  }

  async listExercises(): Promise<Exercise[]> {
    return (await this.readStateAsync()).exercises;
  }

  async getExerciseById(id: string): Promise<Exercise | null> {
    return (await this.readStateAsync()).exercises.find((e) => e.id === id) ?? null;
  }

  async upsertExercise(exercise: Exercise): Promise<Exercise> {
    return this.mutate((state) => {
      const now = new Date().toISOString();
      const updated: Exercise = { ...exercise, updatedAt: now };
      const idx = state.exercises.findIndex((e) => e.id === exercise.id);
      if (idx === -1) {
        state.exercises.unshift(updated);
      } else {
        state.exercises[idx] = updated;
      }
      return updated;
    });
  }

  async createAttempt(input: NewAttemptInput): Promise<Attempt> {
    return this.mutate((state) => {
      const now = new Date().toISOString();
      const attempt: Attempt = {
        ...input,
        id: `att-${crypto.randomUUID()}`,
        createdAt: now,
        updatedAt: now,
      };
      state.attempts.unshift(attempt);
      return attempt;
    });
  }

  async getAttemptById(id: string): Promise<Attempt | null> {
    return (await this.readStateAsync()).attempts.find((a) => a.id === id) ?? null;
  }

  async listAttemptsByStudent(studentId: string): Promise<Attempt[]> {
    return (await this.readStateAsync()).attempts.filter((a) => a.studentId === studentId);
  }

  async listAttemptsByClass(classId: string): Promise<Attempt[]> {
    return (await this.readStateAsync()).attempts.filter((a) => a.classId === classId);
  }

  async updateAttemptGrading(
    attemptId: string,
    patch: {
      status: GradingStatus;
      aiEvaluation?: AiEvaluation;
      errorMessage?: string;
    },
  ): Promise<Attempt | null> {
    return this.mutate((state) => {
      const idx = state.attempts.findIndex((a) => a.id === attemptId);
      if (idx === -1) return null;
      const updated: Attempt = {
        ...state.attempts[idx],
        status: patch.status,
        aiEvaluation: patch.aiEvaluation ?? state.attempts[idx].aiEvaluation,
        errorMessage: patch.errorMessage,
        updatedAt: new Date().toISOString(),
      };
      state.attempts[idx] = updated;
      return updated;
    });
  }

  async applyTeacherOverride(
    attemptId: string,
    override: TeacherOverride,
  ): Promise<Attempt | null> {
    return this.mutate((state) => {
      const idx = state.attempts.findIndex((a) => a.id === attemptId);
      if (idx === -1) return null;
      const updated: Attempt = {
        ...state.attempts[idx],
        status: 'graded',
        teacherOverride: override,
        updatedAt: new Date().toISOString(),
      };
      state.attempts[idx] = updated;
      return updated;
    });
  }

  async createGradingJob(attemptId: string, studentId: string): Promise<GradingJob> {
    return this.mutate((state) => {
      const now = new Date().toISOString();
      const job: GradingJob = {
        id: `job-${crypto.randomUUID()}`,
        attemptId,
        studentId,
        status: 'pending',
        attemptsCount: 0,
        createdAt: now,
        updatedAt: now,
      };
      state.gradingJobs.unshift(job);
      return job;
    });
  }

  async getGradingJobById(jobId: string): Promise<GradingJob | null> {
    return (await this.readStateAsync()).gradingJobs.find((j) => j.id === jobId) ?? null;
  }

  async updateGradingJob(
    jobId: string,
    patch: Partial<Pick<GradingJob, 'status' | 'attemptsCount' | 'lastError'>>,
  ): Promise<GradingJob | null> {
    return this.mutate((state) => {
      const idx = state.gradingJobs.findIndex((j) => j.id === jobId);
      if (idx === -1) return null;
      const updated: GradingJob = {
        ...state.gradingJobs[idx],
        ...patch,
        updatedAt: new Date().toISOString(),
      };
      state.gradingJobs[idx] = updated;
      return updated;
    });
  }

  async countRecentJobsForStudent(
    studentId: string,
    sinceIso: string,
  ): Promise<number> {
    const since = new Date(sinceIso).getTime();
    return (await this.readStateAsync()).gradingJobs.filter(
      (j) => j.studentId === studentId && new Date(j.createdAt).getTime() >= since,
    ).length;
  }

  async listRemediationByStudent(studentId: string): Promise<RemediationItem[]> {
    return (await this.readStateAsync()).remediationItems.filter(
      (r) => r.studentId === studentId,
    );
  }

  async addRemediationItems(
    items: readonly NewRemediationInput[],
  ): Promise<RemediationItem[]> {
    if (items.length === 0) return [];
    return this.mutate((state) => {
      const added: RemediationItem[] = items.map((item) => ({
        ...item,
        id: `rem-${crypto.randomUUID()}`,
      }));
      state.remediationItems.push(...added);
      return added;
    });
  }

  async completeRemediationItems(
    ids: readonly string[],
    completedAt: string,
  ): Promise<void> {
    if (ids.length === 0) return;
    const set = new Set(ids);
    await this.mutate((state) => {
      state.remediationItems = state.remediationItems.map((item) =>
        set.has(item.id) ? { ...item, completedAt } : item,
      );
    });
  }

  async listAssignmentsByClass(classId: string): Promise<Assignment[]> {
    return (await this.readStateAsync()).assignments.filter((a) => a.classId === classId);
  }

  async getAssignmentById(id: string): Promise<Assignment | null> {
    return (await this.readStateAsync()).assignments.find((a) => a.id === id) ?? null;
  }

  async createAssignment(input: NewAssignmentInput): Promise<Assignment> {
    return this.mutate((state) => {
      const assignment: Assignment = {
        ...input,
        id: `asg-${crypto.randomUUID()}`,
        createdAt: new Date().toISOString(),
      };
      state.assignments.unshift(assignment);
      return assignment;
    });
  }

  private storeUploadInMemory(
    fileName: string,
    buffer: Buffer,
    mimeType: string,
  ): void {
    if (buffer.byteLength > MAX_MEMORY_UPLOAD_BYTES) {
      return;
    }
    while (
      this.memoryUploads.size >= MAX_MEMORY_UPLOAD_ENTRIES ||
      this.memoryUploadBytes + buffer.byteLength > MAX_MEMORY_UPLOAD_BYTES
    ) {
      const oldestKey = this.memoryUploads.keys().next().value;
      if (!oldestKey) break;
      const oldest = this.memoryUploads.get(oldestKey);
      this.memoryUploads.delete(oldestKey);
      if (oldest) {
        this.memoryUploadBytes = Math.max(
          0,
          this.memoryUploadBytes - oldest.buffer.byteLength,
        );
      }
    }
    this.memoryUploads.set(fileName, { buffer, mimeType });
    this.memoryUploadBytes += buffer.byteLength;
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
    const fileName = `${safeStudent}_${Date.now()}_${crypto.randomBytes(4).toString('hex')}.${ext}`;
    if (this.useNetlifyBlobs) {
      try {
        const { getStore } = await import('@netlify/blobs');
        const uploadsStore = getStore('coach-maths-uploads');
        await uploadsStore.set(
          fileName,
          params.buffer.buffer.slice(
            params.buffer.byteOffset,
            params.buffer.byteOffset + params.buffer.byteLength,
          ) as ArrayBuffer,
          { metadata: { mimeType: params.mimeType } },
        );
        return `/api/uploads/${fileName}`;
      } catch (err) {
        console.error('[local-store] Netlify Blobs upload failed:', err);
      }
    }
    if (this.memoryState) {
      this.storeUploadInMemory(fileName, params.buffer, params.mimeType);
      return `/api/uploads/${fileName}`;
    }
    try {
      const fullPath = path.join(this.uploadsDir, fileName);
      fs.writeFileSync(fullPath, params.buffer, { mode: 0o600 });
    } catch {
      this.storeUploadInMemory(fileName, params.buffer, params.mimeType);
    }
    return `/api/uploads/${fileName}`;
  }

  async readCopyPhoto(
    photoUrl: string,
  ): Promise<{ buffer: Buffer; mimeType: string } | null> {
    const fileName = path.basename(photoUrl);
    if (!fileName || fileName.includes('..')) return null;
    if (this.useNetlifyBlobs) {
      try {
        const { getStore } = await import('@netlify/blobs');
        const uploadsStore = getStore('coach-maths-uploads');
        const ab = await uploadsStore.get(fileName, { type: 'arrayBuffer' });
        if (ab) {
          const ext = path.extname(fileName).toLowerCase();
          const mimeType =
            ext === '.png' ? 'image/png' : ext === '.webp' ? 'image/webp' : 'image/jpeg';
          return { buffer: Buffer.from(ab), mimeType };
        }
      } catch (err) {
        console.error('[local-store] Netlify Blobs read upload failed:', err);
      }
    }
    const inMem = this.memoryUploads.get(fileName);
    if (inMem) return inMem;
    if (this.memoryState) return null;
    const fullPath = path.join(this.uploadsDir, fileName);
    if (!fs.existsSync(fullPath)) return null;
    const ext = path.extname(fileName).toLowerCase();
    const mimeType =
      ext === '.png' ? 'image/png' : ext === '.webp' ? 'image/webp' : 'image/jpeg';
    return { buffer: fs.readFileSync(fullPath), mimeType };
  }

  async createQrToken(token: QrUploadToken): Promise<QrUploadToken> {
    return this.mutate((state) => {
      state.qrTokens.push(token);
      return token;
    });
  }

  async getQrToken(token: string): Promise<QrUploadToken | null> {
    return (await this.readStateAsync()).qrTokens.find((q) => q.token === token) ?? null;
  }

  async updateQrToken(
    token: string,
    patch: Partial<Pick<QrUploadToken, 'uploadedPhotoUrls' | 'consumed'>>,
  ): Promise<QrUploadToken | null> {
    return this.mutate((state) => {
      const idx = state.qrTokens.findIndex((q) => q.token === token);
      if (idx === -1) return null;
      const updated: QrUploadToken = { ...state.qrTokens[idx], ...patch };
      state.qrTokens[idx] = updated;
      return updated;
    });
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
    return this.mutate((state) => {
      const idx = state.qrTokens.findIndex((q) => q.token === params.token);
      if (idx === -1) return { ok: false, code: 'not_found' as const };
      const record = state.qrTokens[idx];
      if (record.consumed) return { ok: false, code: 'used' as const };
      if (new Date(record.expiresAt).getTime() < new Date(params.nowIso).getTime()) {
        return { ok: false, code: 'expired' as const };
      }
      if (record.uploadedPhotoUrls.length >= record.maxPages) {
        return { ok: false, code: 'max_pages' as const };
      }
      const nextUrls = [...record.uploadedPhotoUrls, params.photoUrl];
      const consumed = params.finalize || nextUrls.length >= record.maxPages;
      state.qrTokens[idx] = {
        ...record,
        uploadedPhotoUrls: nextUrls,
        consumed,
      };
      return { ok: true as const, uploadedPhotoUrls: nextUrls, consumed };
    });
  }

  // JEP (Journal d'Erreurs et de Progrès)
  async listJepEntriesByStudent(studentId: string): Promise<JepEntry[]> {
    const state = await this.readStateAsync();
    const entries = state.jepEntries ?? [];
    return entries
      .filter((e) => e.studentId === studentId)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  async createJepEntry(input: NewJepEntryInput): Promise<JepEntry> {
    const entry: JepEntry = {
      id: `jep-${Date.now()}-${crypto.randomBytes(3).toString('hex')}`,
      createdAt: new Date().toISOString(),
      ...input,
    };
    return this.mutate((state) => {
      if (!state.jepEntries) {
        state.jepEntries = [];
      }
      state.jepEntries.unshift(entry);
      return entry;
    });
  }

  async updateJepEntry(
    id: string,
    patch: Partial<Pick<JepEntry, 'resolved' | 'resolvedAt' | 'errorDescription' | 'actionPlan' | 'category'>>,
  ): Promise<JepEntry | null> {
    return this.mutate((state) => {
      if (!state.jepEntries) return null;
      const idx = state.jepEntries.findIndex((e) => e.id === id);
      if (idx === -1) return null;
      const updated: JepEntry = { ...state.jepEntries[idx], ...patch };
      state.jepEntries[idx] = updated;
      return updated;
    });
  }

  async deleteJepEntry(id: string, studentId: string): Promise<boolean> {
    return this.mutate((state) => {
      if (!state.jepEntries) return false;
      const initialLength = state.jepEntries.length;
      state.jepEntries = state.jepEntries.filter(
        (e) => !(e.id === id && e.studentId === studentId),
      );
      return state.jepEntries.length < initialLength;
    });
  }

  async getTeacherByEmail(email: string): Promise<Teacher | null> {
    const state = await this.readStateAsync();
    const norm = email.trim().toLowerCase();
    return state.teachers.find((t) => t.email.toLowerCase() === norm) ?? null;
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
    return this.mutate((state) => {
      const idx = state.teachers.findIndex((t) => t.id === teacherId);
      if (idx === -1) return null;
      const updated: Teacher = { ...state.teachers[idx], ...patch };
      state.teachers[idx] = updated;
      return updated;
    });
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
    return this.mutate((state) => {
      const idx = state.students.findIndex((s) => s.id === studentId);
      if (idx === -1) return null;
      const updated: Student = { ...state.students[idx], ...patch };
      state.students[idx] = updated;
      return updated;
    });
  }

  async listSchools(): Promise<School[]> {
    const state = await this.readStateAsync();
    return [...(state.schools ?? [])].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    );
  }

  async getSchoolById(id: string): Promise<School | null> {
    const state = await this.readStateAsync();
    return (state.schools ?? []).find((s) => s.id === id) ?? null;
  }

  async getSchoolByInviteCode(code: string): Promise<School | null> {
    const state = await this.readStateAsync();
    const norm = code.trim().toUpperCase();
    return (state.schools ?? []).find((s) => s.inviteCode.toUpperCase() === norm) ?? null;
  }

  async createSchool(input: Omit<School, 'id' | 'createdAt'>): Promise<School> {
    return this.mutate((state) => {
      if (!state.schools) state.schools = [];
      const dup = state.schools.find(
        (s) => s.inviteCode.toUpperCase() === input.inviteCode.trim().toUpperCase(),
      );
      if (dup) {
        throw new Error('Ce code établissement est déjà utilisé.');
      }
      const created: School = {
        ...input,
        inviteCode: input.inviteCode.trim().toUpperCase(),
        id: `school-${crypto.randomUUID()}`,
        createdAt: new Date().toISOString(),
      };
      state.schools.push(created);
      return created;
    });
  }

  async updateSchoolLicense(
    id: string,
    patch: Partial<Pick<School, 'licenseStatus' | 'maxStudents' | 'maxTeachers' | 'expiresAt'>>,
  ): Promise<School | null> {
    return this.mutate((state) => {
      if (!state.schools) return null;
      const idx = state.schools.findIndex((s) => s.id === id);
      if (idx === -1) return null;
      const updated: School = { ...state.schools[idx], ...patch };
      state.schools[idx] = updated;
      return updated;
    });
  }

  async ensureIndividualClassForLevel(level: ExamLevel): Promise<Classroom> {
    const codeByLevel: Record<ExamLevel, { code: string; name: string }> = {
      bac: { code: 'INDIV-TERM', name: 'Accès Individuel — Terminale Spé' },
      premiere_gen: { code: 'INDIV-1G', name: 'Accès Individuel — 1ère Générale' },
      premiere_techno: { code: 'INDIV-1T', name: 'Accès Individuel — 1ère Techno' },
      brevet: { code: 'INDIV-3E', name: 'Accès Individuel — 3ème Brevet' },
    };
    const spec = codeByLevel[level];
    return this.mutate((state) => {
      const existing = state.classes.find((c) => c.code === spec.code);
      if (existing) return existing;
      const ownerId = state.teachers[0]?.id ?? 'teacher-demo-1';
      const created: Classroom = {
        id: `cls-indiv-${level}`,
        teacherId: ownerId,
        name: spec.name,
        code: spec.code,
        hourlyQuotaPerStudent: 40,
        createdAt: new Date().toISOString(),
      };
      state.classes.push(created);
      return created;
    });
  }

  async createSchoolQuoteRequest(
    input: Omit<SchoolQuoteRequest, 'id' | 'status' | 'createdAt'>,
  ): Promise<SchoolQuoteRequest> {
    return this.mutate((state) => {
      if (!state.schoolQuoteRequests) state.schoolQuoteRequests = [];
      const created: SchoolQuoteRequest = {
        ...input,
        id: `quote-${crypto.randomUUID()}`,
        status: 'new',
        createdAt: new Date().toISOString(),
      };
      state.schoolQuoteRequests.unshift(created);
      return created;
    });
  }

  async listSchoolQuoteRequests(): Promise<SchoolQuoteRequest[]> {
    const state = await this.readStateAsync();
    return [...(state.schoolQuoteRequests ?? [])];
  }
}
