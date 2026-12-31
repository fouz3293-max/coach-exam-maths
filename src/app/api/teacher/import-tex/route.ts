import crypto from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { splitApmepExamTex } from '@/lib/generic/tex-splitter';
import { getGradingProvider } from '@/lib/grading/providers';
import { AiSegmentationOutputSchema } from '@/lib/grading/schema';
import { getDataStore } from '@/lib/storage';
import { requireTeacher, jsonError } from '@/lib/api/guards';
import type { Exercise } from '@/domain/types';

const ParseActionSchema = z.object({
  action: z.literal('parse'),
  subjectTex: z.string().min(10),
  solutionTex: z.string().optional().default(''),
});

const SegmentActionSchema = z.object({
  action: z.literal('segment'),
  cleanSubject: z.string().min(10),
  cleanSolution: z.string().optional().default(''),
});

const PublishActionSchema = z.object({
  action: z.literal('publish'),
  exercise: z.object({
    id: z.string().optional(),
    title: z.string().min(3),
    year: z.number().int().min(2000).max(2035),
    center: z.string().min(2),
    day: z.string().default(''),
    exerciseNumber: z.number().int().min(1).max(10),
    theme: z.enum([
      'suites',
      'analyse',
      'probabilites',
      'espace',
      'nombres',
      'donnees_fonctions',
      'geometrie',
      'algo',
    ]),
    totalPoints: z.number().positive(),
    recommendedMinutes: z.number().int().min(10).max(180).default(45),
    genericSourceLabel: z.string().min(5),
    genericUrl: z
      .string()
      .url()
      .refine((raw) => {
        try {
          const u = new URL(raw);
          return (
            u.protocol === 'https:' &&
            (u.hostname === 'apmep.fr' ||
              u.hostname === 'www.apmep.fr' ||
              u.hostname === 'generic.fr' ||
              u.hostname === 'www.generic.fr')
          );
        } catch {
          return false;
        }
      }, 'Le lien source doit pointer vers https://www.apmep.fr/ ou https://www.generic.fr/.'),
    context: z.string().min(5),
    figureUrls: z
      .array(
        z.string().refine(
          (u) => u.startsWith('https://') || u.startsWith('/api/'),
          'URL de figure non autorisée.',
        ),
      )
      .optional(),
    units: z
      .array(
        z.object({
          id: z.string().optional(),
          label: z.string().min(1),
          prompt: z.string().min(3),
          admittedPrerequisites: z.string().default(''),
          primaryArchetypeId: z.string().min(1),
          secondaryArchetypeId: z.string().optional(),
          maxPoints: z.number().positive(),
          hints: z.array(z.string()).default([]),
          officialSolution: z.string().min(3),
        }),
      )
      .min(1),
  }),
});

export async function POST(req: NextRequest): Promise<NextResponse> {
  const auth = requireTeacher(req);
  if (!auth.ok) return auth.response;

  const body = await req.json().catch(() => null);
  if (!body || typeof body !== 'object' || !('action' in body)) {
    return jsonError('Action manquante (parse, segment ou publish).', 400);
  }

  const action = (body as { action: string }).action;
  const store = getDataStore();

  if (action === 'parse') {
    const parsed = ParseActionSchema.safeParse(body);
    if (!parsed.success) {
      return jsonError('Fichier .tex sujet invalide ou trop court.', 400);
    }
    const exercises = splitApmepExamTex(
      parsed.data.subjectTex,
      parsed.data.solutionTex,
    );
    return NextResponse.json({ exercises });
  }

  if (action === 'segment') {
    const parsed = SegmentActionSchema.safeParse(body);
    if (!parsed.success) {
      return jsonError('Contenu d’exercice invalide.', 400);
    }
    const archetypes = await store.listArchetypes();
    const provider = getGradingProvider();
    try {
      const raw = await provider.segmentApmepExercise({
        cleanSubject: parsed.data.cleanSubject,
        cleanSolution: parsed.data.cleanSolution,
        archetypes,
      });
      const validated = AiSegmentationOutputSchema.safeParse(raw);
      if (!validated.success) {
        return jsonError('Découpage IA invalide — ajuste manuellement les questions.', 422);
      }
      return NextResponse.json({ proposal: validated.data });
    } catch (err) {
      return jsonError(
        err instanceof Error ? err.message : 'Échec du découpage assisté.',
        500,
      );
    }
  }

  if (action === 'publish') {
    const parsed = PublishActionSchema.safeParse(body);
    if (!parsed.success) {
      return jsonError(
        parsed.error.issues[0]?.message ?? 'Exercice invalide.',
        400,
      );
    }

    const input = parsed.data.exercise;
    const now = new Date().toISOString();
    const exerciseId =
      input.id ??
      `generic-${input.year}-${input.center.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-ex${input.exerciseNumber}-${crypto.randomBytes(3).toString('hex')}`;

    const exercise: Exercise = {
      id: exerciseId,
      title: input.title,
      year: input.year,
      center: input.center,
      day: input.day,
      exerciseNumber: input.exerciseNumber,
      theme: input.theme,
      totalPoints: input.totalPoints,
      recommendedMinutes: input.recommendedMinutes,
      genericSourceLabel: input.genericSourceLabel.includes('Annales')
        ? input.genericSourceLabel
        : `Source : Annales — ${input.genericSourceLabel}`,
      genericUrl: input.genericUrl,
      context: input.context,
      figureUrls: input.figureUrls ?? [],
      units: input.units.map((u, idx) => ({
        id: u.id ?? `${exerciseId}-u${idx + 1}`,
        exerciseId,
        orderIndex: idx,
        label: u.label,
        prompt: u.prompt,
        admittedPrerequisites: u.admittedPrerequisites,
        primaryArchetypeId: u.primaryArchetypeId,
        secondaryArchetypeId: u.secondaryArchetypeId,
        maxPoints: u.maxPoints,
        hints: u.hints,
        officialSolution: u.officialSolution,
      })),
      createdAt: now,
      updatedAt: now,
    };

    const saved = await store.upsertExercise(exercise);
    return NextResponse.json({ exercise: saved }, { status: 201 });
  }

  return jsonError(`Action non reconnue : ${action}`, 400);
}
