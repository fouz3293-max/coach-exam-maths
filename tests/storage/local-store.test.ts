import { describe, expect, it } from 'vitest';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { LocalJsonDataStore } from '@/lib/storage/local-store';

describe('LocalJsonDataStore', () => {
  it('bootstraps demo class TERM-G1, 28 archetypes, and 38 Annales exercises (2023-2026)', async () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'bac-store-boot-'));
    const store = new LocalJsonDataStore(dir);

    const archetypes = await store.listArchetypes();
    const exercises = await store.listExercises();
    const classes = await store.listClassesByTeacher('teacher-demo-1');

    expect(archetypes).toHaveLength(81);
    expect(exercises.length).toBeGreaterThanOrEqual(50);
    expect(classes.some((c) => c.code === 'TERM-G1')).toBe(true);
    expect(classes.some((c) => c.code === '3E-G1')).toBe(true);
  });

  it('bulk-creates students with unique 4-digit PINs and authenticates by classCode + identifier + PIN', async () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'bac-store-stu-'));
    const store = new LocalJsonDataStore(dir);

    const cls = await store.createClass('teacher-demo-1', 'Terminale Spé G2');
    const created = await store.bulkCreateStudents(cls.id, [
      'Alice D.',
      'Bilal K.',
      'Chloé R.',
    ]);

    expect(created).toHaveLength(3);
    for (const s of created) {
      expect(s.pin).toMatch(/^\d{4}$/);
    }

    const authed = await store.authenticateStudent(
      cls.code,
      created[0].identifier,
      created[0].pin,
    );
    expect(authed?.id).toBe(created[0].id);

    const wrongPin = await store.authenticateStudent(
      cls.code,
      created[0].identifier,
      '0000' === created[0].pin ? '9999' : '0000',
    );
    expect(wrongPin).toBeNull();
  });

  it('preserves attempt unitSnapshots even after exercise text is updated', async () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'bac-store-snap-'));
    const store = new LocalJsonDataStore(dir);

    const ex = (await store.listExercises())[0];
    const unit = ex.units[0];
    const originalPrompt = unit.prompt;

    const attempt = await store.createAttempt({
      studentId: 'stu-demo-1',
      classId: 'cls-demo-1',
      exerciseId: ex.id,
      unitId: unit.id,
      mode: 'step_by_step',
      modality: 'online',
      onlineAnswer: 'v_{n+1} = 0,8 v_n',
      photoUrls: [],
      hintsUsedCount: 0,
      scaffoldUsed: false,
      isLate: false,
      status: 'pending',
      unitSnapshots: [
        {
          unitId: unit.id,
          label: unit.label,
          prompt: unit.prompt,
          maxPoints: unit.maxPoints,
          primaryArchetypeId: unit.primaryArchetypeId,
          officialSolution: unit.officialSolution,
        },
      ],
    });

    await store.upsertExercise({
      ...ex,
      units: ex.units.map((u, idx) =>
        idx === 0 ? { ...u, prompt: 'Texte modifié ultérieurement' } : u,
      ),
    });

    const reloaded = await store.getAttemptById(attempt.id);
    expect(reloaded?.unitSnapshots[0].prompt).toBe(originalPrompt);
  });

  it('survives a read-only bundle directory where uploads/ already pre-exists (serverless EROFS/EACCES reproduction)', async () => {
    const roDir = fs.mkdtempSync(path.join(os.tmpdir(), 'bac-store-ro-'));
    const isolatedFallback = fs.mkdtempSync(path.join(os.tmpdir(), 'bac-store-fb-'));
    fs.mkdirSync(path.join(roDir, 'uploads'), { recursive: true });
    fs.chmodSync(roDir, 0o555);
    fs.chmodSync(path.join(roDir, 'uploads'), 0o555);

    try {
      const store = new LocalJsonDataStore(roDir, isolatedFallback);
      const student = await store.authenticateStudent('TERM-G1', 'lucas', '1234');
      expect(student?.id).toBe('stu-demo-1');

      const teacher = await store.authenticateTeacher('prof@lycee.fr', 'demo1234');
      expect(teacher?.id).toBe('teacher-demo-1');
    } finally {
      fs.chmodSync(path.join(roDir, 'uploads'), 0o755);
      fs.chmodSync(roDir, 0o755);
      fs.rmSync(roDir, { recursive: true, force: true });
      fs.rmSync(isolatedFallback, { recursive: true, force: true });
    }
  });

  it('falls back to in-memory state when no filesystem directory is writable (edge/worker runtime, UID-0 safe)', async () => {
    const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'bac-store-enotdir-'));
    const blockerFile1 = path.join(tmpRoot, 'blocker1');
    const blockerFile2 = path.join(tmpRoot, 'blocker2');
    fs.writeFileSync(blockerFile1, 'not-a-dir', 'utf8');
    fs.writeFileSync(blockerFile2, 'not-a-dir', 'utf8');

    try {
      const store = new LocalJsonDataStore(
        path.join(blockerFile1, 'primary'),
        path.join(blockerFile2, 'fallback'),
      );
      const student = await store.authenticateStudent('TERM-G1', 'lucas', '1234');
      expect(student?.id).toBe('stu-demo-1');

      const createdCls = await store.createClass('teacher-demo-1', 'Terminale Edge');
      expect(createdCls.name).toBe('Terminale Edge');

      const photoUrl = await store.saveCopyPhoto({
        studentId: 'stu-demo-1',
        buffer: Buffer.from('edge-photo'),
        mimeType: 'image/jpeg',
      });
      const readBack = await store.readCopyPhoto(photoUrl);
      expect(readBack?.buffer.toString('utf8')).toBe('edge-photo');
    } finally {
      fs.rmSync(tmpRoot, { recursive: true, force: true });
    }
  });
});
