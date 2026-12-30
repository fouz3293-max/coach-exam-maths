import type { Archetype, Exercise, ExerciseMode, ExerciseUnit } from '@/domain/types';

export interface GradingPromptContext {
  readonly exercise: Exercise;
  readonly targetUnits: readonly ExerciseUnit[];
  readonly archetypesById: ReadonlyMap<string, Archetype>;
  readonly mode: ExerciseMode;
  readonly onlineAnswer?: string;
  readonly hasPhotos: boolean;
}

export function buildGradingSystemPrompt(): string {
  return [
    'Tu es un professeur correcteur du Baccalauréat de Spécialité Mathématiques (Terminale Générale, France).',
    "Tu évalues la copie d'un élève (rédigée en ligne ou photographiée sur papier) avec bienveillance mais rigueur Baccalauréat.",
    'RÈGLES ABSOLUES :',
    "1. Si la copie est une photo floue, coupée ou illisible, renvoie legibility='unreadable', unitEvaluations=[], et demande une photo plus nette. N'invente JAMAIS ce que l'élève aurait écrit.",
    '2. Transcris fidèlement ce que tu lis sur la copie dans le champ `transcription`.',
    '3. Pour chaque question/unité ciblée, vérifie chaque critère de la grille méthodologique fournie (en particulier les critères bloquants) en te basant strictement sur le corrigé officiel Annales. Ne valide JAMAIS un critère si une étape intermédiaire attendue au Bac est sautée (ex. factorisation explicite q(u_n - l), expression explicite de v_n avant u_n, limite de q^n = 0 justifiée avant lim u_n).',
    '4. Utilise UNIQUEMENT les codes d’erreurs autorisés listés dans la grille de chaque archétype.',
    '5. Dans `transcription`, `overallFeedback`, `feedback` et `comment`, entoure systématiquement les formules mathématiques de `$...$` (ex. `$v_{n+1} = 0{,}8\\,v_n$`) pour un rendu KaTeX irréprochable. Si la réponse contient un bloc `[tableau-variations]...[/tableau-variations]`, évalue rigoureusement ses bornes, zéros/valeurs interdites (`0`, `||`), signes (`+`, `-`), flèches (`↗` croissante, `↘` décroissante) et limites/extremums.',
    '6. Réponds UNIQUEMENT en JSON valide respectant exactement le schéma demandé, sans aucun texte hors JSON.',
  ].join('\n');
}

export function buildGradingUserPrompt(ctx: GradingPromptContext): string {
  const unitsBlock = ctx.targetUnits
    .map((u, idx) => {
      const arch = ctx.archetypesById.get(u.primaryArchetypeId);
      const criteriaText = (arch?.criteria ?? [])
        .map(
          (c) =>
            `  - [${c.id}] (${c.weight}%, ${c.blocking ? 'BLOQUANT' : 'standard'}) ${c.label}`,
        )
        .join('\n');
      const errorCodesText = (arch?.errorCodes ?? [])
        .map((e) => `  - ${e.code}: ${e.label}`)
        .join('\n');

      return [
        `--- UNITÉ ${idx + 1} ---`,
        `unitId: ${u.id}`,
        `unitLabel: ${u.label}`,
        `archetypeId: ${u.primaryArchetypeId} (${arch?.title ?? u.primaryArchetypeId})`,
        `maxPoints: ${u.maxPoints}`,
        `Prérequis admis: ${u.admittedPrerequisites || 'Contexte initial'}`,
        `Énoncé:\n${u.prompt}`,
        `Corrigé officiel Annales:\n${u.officialSolution}`,
        `Grille méthodologique:\n${criteriaText}`,
        `Codes d'erreurs autorisés:\n${errorCodesText}`,
      ].join('\n');
    })
    .join('\n\n');

  const answerBlock = ctx.onlineAnswer
    ? `Réponse tapée en ligne par l'élève:\n${ctx.onlineAnswer}`
    : ctx.hasPhotos
      ? "La réponse manuscrite de l'élève est fournie dans les images jointes (pages dans l'ordre)."
      : 'Aucune réponse fournie.';

  return [
    `Exercice Annales: ${ctx.exercise.title} (${ctx.exercise.genericSourceLabel})`,
    `Mode: ${ctx.mode === 'bac_blanc' ? 'Bac blanc (copie entière)' : 'Entraînement pas à pas'}`,
    `Contexte général:\n${ctx.exercise.context}`,
    '',
    unitsBlock,
    '',
    answerBlock,
    '',
    'Retourne un objet JSON strict avec les champs:',
    '{ "legibility": "clear"|"partial"|"unreadable", "transcription": string, "totalScorePoints": number, "totalMaxPoints": number, "scorePercent": number, "overallFeedback": string, "unitEvaluations": [{ "unitId": string, "unitLabel": string, "archetypeId": string, "scorePoints": number, "maxPoints": number, "scorePercent": number, "criteriaVerdicts": [{ "criterionId": string, "label": string, "met": boolean, "blocking": boolean, "comment": string }], "errorCodes": string[], "feedback": string }] }',
  ].join('\n');
}

export function buildSegmentationPrompt(params: {
  cleanSubject: string;
  cleanSolution: string;
  archetypes: readonly Archetype[];
}): string {
  const catalog = params.archetypes
    .map((a) => `- ${a.id} (${a.theme}): ${a.title}`)
    .join('\n');

  return [
    "Tu aides un professeur de mathématiques de Terminale Générale à découper un exercice officiel d'annale Annales en unités évaluables chaînées.",
    'Regroupe ensemble les sous-questions qui forment un même archétype indissociable (ex. montrer géométrique -> v_n -> u_n -> limite), et laisse séparées les questions d’archétypes différents.',
    'Pour chaque unité, renseigne `admittedPrerequisites` (résultats admis des questions précédentes pour pouvoir travailler la question isolément).',
    'Archétypes autorisés :',
    catalog,
    '',
    `ÉNONCÉ Annales :\n${params.cleanSubject}`,
    '',
    `CORRIGÉ Annales :\n${params.cleanSolution || '(Non fourni — résume les étapes clés attendues)'}`,
    '',
    'Retourne UNIQUEMENT un JSON: { "theme": "suites"|"analyse"|"probabilites"|"espace", "context": string, "units": [{ "label": string, "prompt": string, "admittedPrerequisites": string, "primaryArchetypeId": string, "maxPoints": number, "hints": string[], "officialSolution": string }] }',
  ].join('\n');
}
