import { z } from 'zod';

export const CriterionVerdictSchema = z.object({
  criterionId: z.string().min(1),
  label: z.string().min(1),
  met: z.boolean(),
  blocking: z.boolean(),
  comment: z.string(),
});

export const UnitEvaluationSchema = z
  .object({
    unitId: z.string().min(1),
    unitLabel: z.string().min(1),
    archetypeId: z.string().min(1),
    scorePoints: z.number().min(0),
    maxPoints: z.number().positive(),
    scorePercent: z.number().min(0).max(100),
    criteriaVerdicts: z.array(CriterionVerdictSchema),
    errorCodes: z.array(z.string()),
    feedback: z.string(),
  })
  .refine((u) => u.scorePoints <= u.maxPoints + 0.001, {
    message: 'scorePoints ne peut pas dépasser maxPoints.',
  });

export const AiGradingOutputSchema = z
  .object({
    legibility: z.enum(['clear', 'partial', 'unreadable']),
    transcription: z.string(),
    totalScorePoints: z.number().min(0),
    totalMaxPoints: z.number().min(0),
    scorePercent: z.number().min(0).max(100),
    overallFeedback: z.string(),
    unitEvaluations: z.array(UnitEvaluationSchema),
  })
  .refine(
    (out) => out.legibility === 'unreadable' || out.unitEvaluations.length > 0,
    { message: 'unitEvaluations ne peut pas être vide pour une copie lisible.' },
  );

export type ValidatedAiGradingOutput = z.infer<typeof AiGradingOutputSchema>;

export const SegmentedUnitSchema = z.object({
  label: z.string().min(1),
  prompt: z.string().min(1),
  admittedPrerequisites: z.string(),
  primaryArchetypeId: z.string().min(1),
  maxPoints: z.number().positive(),
  hints: z.array(z.string()),
  officialSolution: z.string().min(1),
});

export const AiSegmentationOutputSchema = z.object({
  theme: z
    .enum([
      'suites',
      'analyse',
      'probabilites',
      'espace',
      'nombres',
      'donnees_fonctions',
      'geometrie',
      'algo',
    ])
    .optional(),
  context: z.string().optional(),
  units: z.array(SegmentedUnitSchema),
});

export type ValidatedSegmentationOutput = z.infer<typeof AiSegmentationOutputSchema>;
