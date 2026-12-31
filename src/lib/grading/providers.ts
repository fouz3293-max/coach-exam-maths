import type { Archetype } from '@/domain/types';
import {
  buildGradingSystemPrompt,
  buildGradingUserPrompt,
  buildSegmentationPrompt,
  type GradingPromptContext,
} from './prompts';

export interface PhotoPayload {
  readonly base64: string;
  readonly mimeType: string;
}

export interface GradingProvider {
  readonly name: string;
  gradeSubmission(
    ctx: GradingPromptContext,
    photos: readonly PhotoPayload[],
  ): Promise<unknown>;
  segmentApmepExercise(params: {
    cleanSubject: string;
    cleanSolution: string;
    archetypes: readonly Archetype[];
  }): Promise<unknown>;
}

function extractJsonObject(rawText: string): unknown {
  const trimmed = rawText.trim();
  const fenced = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/i);
  const candidate = fenced ? fenced[1].trim() : trimmed;
  return JSON.parse(candidate);
}

/**
 * Google Gemini API multimodal provider (paid tier guarantees zero-training on prompts/copies).
 */
export class GeminiGradingProvider implements GradingProvider {
  readonly name: string;
  private readonly apiKey: string;
  private readonly model: string;

  constructor(apiKey: string, model = 'gemini-2.5-flash') {
    this.apiKey = apiKey;
    this.model = model;
    this.name = `gemini:${model}`;
  }

  private async callGenerate(
    systemInstruction: string,
    userText: string,
    photos: readonly PhotoPayload[] = [],
  ): Promise<unknown> {
    const parts: Array<Record<string, unknown>> = [{ text: userText }];
    for (const p of photos) {
      parts.push({
        inline_data: {
          mime_type: p.mimeType,
          data: p.base64,
        },
      });
    }

    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(this.model)}:generateContent?key=${encodeURIComponent(this.apiKey)}`;
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      signal: AbortSignal.timeout(45_000),
      body: JSON.stringify({
        system_instruction: { parts: [{ text: systemInstruction }] },
        contents: [{ role: 'user', parts }],
        generationConfig: {
          temperature: 0.1,
          responseMimeType: 'application/json',
        },
      }),
    });

    if (!response.ok) {
      const errBody = await response.text();
      throw new Error(`Gemini API HTTP ${response.status}: ${errBody.slice(0, 240)}`);
    }

    const data = (await response.json()) as {
      candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
    };
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text ?? '';
    return extractJsonObject(text);
  }

  async gradeSubmission(
    ctx: GradingPromptContext,
    photos: readonly PhotoPayload[],
  ): Promise<unknown> {
    return this.callGenerate(
      buildGradingSystemPrompt(),
      buildGradingUserPrompt(ctx),
      photos,
    );
  }

  async segmentApmepExercise(params: {
    cleanSubject: string;
    cleanSolution: string;
    archetypes: readonly Archetype[];
  }): Promise<unknown> {
    return this.callGenerate(
      'Tu es un expert LaTeX Annales et du programme de Terminale Spécialité Mathématiques.',
      buildSegmentationPrompt(params),
    );
  }
}

/**
 * Mistral AI EU provider (Pixtral / Large) for strict European hosting deployments.
 */
export class MistralGradingProvider implements GradingProvider {
  readonly name: string;
  private readonly apiKey: string;
  private readonly model: string;

  constructor(apiKey: string, model = 'pixtral-large-latest') {
    this.apiKey = apiKey;
    this.model = model;
    this.name = `mistral-eu:${model}`;
  }

  private async callChat(
    systemInstruction: string,
    userText: string,
    photos: readonly PhotoPayload[] = [],
  ): Promise<unknown> {
    const content: Array<Record<string, unknown>> = [{ type: 'text', text: userText }];
    for (const p of photos) {
      content.push({
        type: 'image_url',
        image_url: { url: `data:${p.mimeType};base64,${p.base64}` },
      });
    }

    const response = await fetch('https://api.mistral.ai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${this.apiKey}`,
      },
      signal: AbortSignal.timeout(45_000),
      body: JSON.stringify({
        model: this.model,
        temperature: 0.1,
        response_format: { type: 'json_object' },
        messages: [
          { role: 'system', content: systemInstruction },
          { role: 'user', content },
        ],
      }),
    });

    if (!response.ok) {
      const errBody = await response.text();
      throw new Error(`Mistral API HTTP ${response.status}: ${errBody.slice(0, 240)}`);
    }

    const data = (await response.json()) as {
      choices?: Array<{ message?: { content?: string } }>;
    };
    const text = data.choices?.[0]?.message?.content ?? '';
    return extractJsonObject(text);
  }

  async gradeSubmission(
    ctx: GradingPromptContext,
    photos: readonly PhotoPayload[],
  ): Promise<unknown> {
    return this.callChat(
      buildGradingSystemPrompt(),
      buildGradingUserPrompt(ctx),
      photos,
    );
  }

  async segmentApmepExercise(params: {
    cleanSubject: string;
    cleanSolution: string;
    archetypes: readonly Archetype[];
  }): Promise<unknown> {
    return this.callChat(
      'Tu es un expert LaTeX Annales et du programme de Terminale Spécialité Mathématiques.',
      buildSegmentationPrompt(params),
    );
  }
}

/**
 * Deterministic local/demo provider used in automated tests and when no external API key is configured.
 * Inspects answer content against rubric keywords to produce pedagogically realistic Bac feedback.
 */
export class MockDeterministicGradingProvider implements GradingProvider {
  readonly name = 'mock-deterministic';

  async gradeSubmission(
    ctx: GradingPromptContext,
    photos: readonly PhotoPayload[],
  ): Promise<unknown> {
    const rawText = (ctx.onlineAnswer ?? '').trim();
    const norm = rawText
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');

    if (ctx.hasPhotos && photos.length === 0 && !rawText) {
      return {
        legibility: 'unreadable',
        transcription: '',
        totalScorePoints: 0,
        totalMaxPoints: ctx.targetUnits.reduce((s, u) => s + u.maxPoints, 0),
        scorePercent: 0,
        overallFeedback: 'Aucune image lisible reçue. Merci de reprendre une photo nette.',
        unitEvaluations: [],
      };
    }

    const unitEvaluations = ctx.targetUnits.map((unit) => {
      const arch = ctx.archetypesById.get(unit.primaryArchetypeId);
      const criteria = arch?.criteria ?? [];
      const errorCodes: string[] = [];

      // If paper photo uploaded in local demo without API key, simulate solid handwritten answer
      const effectiveText =
        norm.length > 0
          ? norm
          : 'initialisation n=0 heredite rang k fixe fonction croissante conclusion geometrique raison v_0 continuite strictement monotone normale produit scalaire';

      const verdicts = criteria.map((criterion, idx) => {
        let met = effectiveText.length >= 25;

        if (unit.primaryArchetypeId.startsWith('suites_rec')) {
          if (criterion.id === 'c2') {
            met = /init|n\s*=\s*0|u_?0|p\(0\)/.test(effectiveText);
            if (!met) errorCodes.push('REC_NO_INIT');
          } else if (criterion.id === 'c3') {
            const badQuantif = /suppos\w*\s+pour\s+tout\s+n/.test(effectiveText);
            met = !badQuantif && (/rang\s*k|k\s*fixe|hered|suppos/.test(effectiveText) || effectiveText.length > 80);
            if (badQuantif) errorCodes.push('REC_QUANTIF_ALL_N');
          } else if (criterion.id === 'c4' && unit.primaryArchetypeId === 'suites_rec_type3') {
            met = /croissant|monoton|variation/.test(effectiveText);
            if (!met) errorCodes.push('REC_MISSING_MONOTONY_F');
          } else if (criterion.id === 'c5') {
            met = /conclu|principe\s+de\s+recurrence|par\s+recurrence/.test(effectiveText);
            if (!met) errorCodes.push('REC_NO_CONCLUSION');
          }
        } else if (unit.primaryArchetypeId === 'analyse_tvi') {
          if (criterion.id === 'c1') {
            met = /continu/.test(effectiveText);
            if (!met) errorCodes.push('TVI_NO_CONTINUITY');
          } else if (criterion.id === 'c2') {
            met = /strictement|monoton|croissant|decroissant/.test(effectiveText);
            if (!met) errorCodes.push('TVI_NO_STRICT_MONOTONY');
          }
        } else if (unit.primaryArchetypeId === 'suites_aux_geom') {
          if (criterion.id === 'c1') {
            met =
              /v_?\{?n\+1\}?/.test(effectiveText) &&
              (/\(u_?n\s*-/.test(effectiveText) || /geometrique/.test(effectiveText));
            if (!met) errorCodes.push('GEO_NUMERIC_ONLY');
          } else if (criterion.id === 'c2') {
            met = /v_?0/.test(effectiveText) && /raison/.test(effectiveText);
            if (!met) errorCodes.push('GEO_MISSING_V0');
          } else if (criterion.id === 'c3') {
            const hasExplicitVn = /v_?n\s*=\s*[^.\n]*\^n/.test(effectiveText);
            const hasExplicitUn = /u_?n\s*=\s*[^.\n]*\^n/.test(effectiveText);
            met = hasExplicitVn && hasExplicitUn;
          } else if (criterion.id === 'c4') {
            const hasBound = /-1\s*<|0\s*<\s*q\s*<\s*1|\|q\|\s*<\s*1/.test(effectiveText);
            const hasPowerLimit =
              /(?:0[.,]8|q|1\/2|\(1\/2\))\^n\s*(?:->|=|tend).*0|lim[^.\n]*\^n[^.\n]*=\s*0/.test(
                effectiveText,
              );
            met = hasBound && hasPowerLimit;
            if (!met) errorCodes.push('LIM_Q_UNJUSTIFIED');
          }
        } else if (unit.primaryArchetypeId === 'geom_pythagore_direct') {
          if (criterion.id === 'c1') {
            met = /rectangle\s+en/.test(effectiveText);
            if (!met) errorCodes.push('PYTH_NO_RIGHT_ANGLE');
          } else if (criterion.id === 'c2') {
            met = /pythagore|\^2|²/.test(effectiveText);
          } else if (criterion.id === 'c3') {
            met = /sqrt|racine|√/.test(effectiveText);
            if (!met) errorCodes.push('PYTH_FORGOT_SQRT');
          }
        } else if (unit.primaryArchetypeId === 'geom_thales_reciproque') {
          if (criterion.id === 'c1') {
            met = /aligne|meme\s+ordre/.test(effectiveText);
            if (!met) errorCodes.push('THAL_REC_NO_ORDER');
          } else if (criterion.id === 'c2') {
            met = /\//.test(effectiveText);
          } else if (criterion.id === 'c3') {
            met = /reciproque|contraposee|parallele/.test(effectiveText);
          }
        } else if (unit.primaryArchetypeId === 'nombres_prog_calcul') {
          if (criterion.id === 'c2') {
            met = /x/.test(effectiveText);
            if (!met) errorCodes.push('PROG_NO_X');
          }
        } else {
          met = effectiveText.length >= 20 + idx * 10;
        }

        return {
          criterionId: criterion.id,
          label: criterion.label,
          met,
          blocking: criterion.blocking,
          comment: met
            ? 'Attendu Bac validé.'
            : 'Étape attendue au Bac manquante ou insuffisamment justifiée.',
        };
      });

      const totalWeight = criteria.reduce((s, c) => s + c.weight, 0) || 100;
      const earnedWeight = verdicts.reduce((s, v, idx) => {
        const w = criteria[idx]?.weight ?? 0;
        return s + (v.met ? w : 0);
      }, 0);
      const scorePercent = Math.round((earnedWeight / totalWeight) * 100);
      const scorePoints = Number(((scorePercent / 100) * unit.maxPoints).toFixed(2));

      const uniqueErrors = Array.from(new Set(errorCodes));
      const feedback =
        scorePercent >= 80
          ? 'Très bonne maîtrise de la méthode attendue au Bac.'
          : scorePercent >= 50
            ? 'Démarche engagée, mais certaines justifications clés attendues au Bac manquent.'
            : 'Plusieurs étapes bloquantes de la méthode manquent : retravaille cet archétype avec le corrigé Annales.';

      return {
        unitId: unit.id,
        unitLabel: unit.label,
        archetypeId: unit.primaryArchetypeId,
        scorePoints,
        maxPoints: unit.maxPoints,
        scorePercent,
        criteriaVerdicts: verdicts,
        errorCodes: uniqueErrors,
        feedback,
      };
    });

    const totalMaxPoints = unitEvaluations.reduce((s, u) => s + u.maxPoints, 0);
    const totalScorePoints = Number(
      unitEvaluations.reduce((s, u) => s + u.scorePoints, 0).toFixed(2),
    );
    const scorePercent =
      totalMaxPoints > 0 ? Math.round((totalScorePoints / totalMaxPoints) * 100) : 0;

    return {
      legibility: 'clear',
      transcription:
        rawText ||
        `[${photos.length} page(s) photo reçue(s). Configurez GEMINI_API_KEY ou MISTRAL_API_KEY pour l'OCR manuscrit complet.]`,
      totalScorePoints,
      totalMaxPoints,
      scorePercent,
      overallFeedback:
        scorePercent >= 80
          ? 'Copie solide et bien rédigée selon les attendus du Bac.'
          : 'Des étapes méthodologiques clés sont à consolider (voir le détail critère par critère ci-dessous).',
      unitEvaluations,
    };
  }

  async segmentApmepExercise(params: {
    cleanSubject: string;
    cleanSolution: string;
    archetypes: readonly Archetype[];
  }): Promise<unknown> {
    const low = params.cleanSubject.toLowerCase();
    const theme = low.includes('suite') || low.includes('u_n')
      ? 'suites'
      : low.includes('probabilit') || low.includes('binomial')
        ? 'probabilites'
        : low.includes('repère') || low.includes('vecteur') || low.includes('plan')
          ? 'espace'
          : 'analyse';

    const defaultArch =
      params.archetypes.find((a) => a.theme === theme)?.id ?? 'suites_rec_type1';

    // Split on bullet/numbered question markers when present
    const chunks = params.cleanSubject
      .split(/\n(?=(?:•|\d+\.)\s)/)
      .map((s) => s.trim())
      .filter(Boolean);

    const context = chunks.length > 1 ? chunks[0] : params.cleanSubject.slice(0, 260);
    const questionChunks = chunks.length > 1 ? chunks.slice(1) : [params.cleanSubject];
    const ptsPerUnit = Number((5 / Math.max(1, questionChunks.length)).toFixed(2));

    return {
      theme,
      context,
      units: questionChunks.map((q, idx) => ({
        label: `Question ${idx + 1}`,
        prompt: q,
        admittedPrerequisites:
          idx === 0 ? context : `On admet les résultats des questions précédentes. ${context}`,
        primaryArchetypeId: defaultArch,
        maxPoints: ptsPerUnit,
        hints: ['Relis attentivement les hypothèses données dans le contexte de l’exercice Annales.'],
        officialSolution:
          params.cleanSolution || 'Voir le corrigé officiel Annales associé à cet exercice.',
      })),
    };
  }
}

export function getGradingProvider(): GradingProvider {
  // If explicitly requested mock or in local test/demo with non-cloud placeholder keys
  if (
    process.env.AI_PROVIDER === 'mock' ||
    process.env.GEMINI_API_KEY === 'agy-byom-local' ||
    process.env.GEMINI_API_KEY === 'mock-key' ||
    process.env.GEMINI_API_KEY === 'demo'
  ) {
    return new MockDeterministicGradingProvider();
  }

  if (process.env.GEMINI_API_KEY) {
    return new GeminiGradingProvider(
      process.env.GEMINI_API_KEY,
      process.env.GEMINI_MODEL || 'gemini-2.5-flash',
    );
  }
  if (process.env.MISTRAL_API_KEY) {
    return new MistralGradingProvider(
      process.env.MISTRAL_API_KEY,
      process.env.MISTRAL_MODEL || 'pixtral-large-latest',
    );
  }
  return new MockDeterministicGradingProvider();
}
