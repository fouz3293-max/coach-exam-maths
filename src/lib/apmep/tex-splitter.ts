import { preprocessApmepLatex } from './latex-preprocessor';

export interface ParsedExamExercise {
  readonly index: number;
  readonly title: string;
  readonly pointsHint?: number;
  readonly rawSubjectTex: string;
  readonly rawSolutionTex: string;
  readonly cleanSubject: string;
  readonly cleanSolution: string;
  readonly figurePlaceholders: readonly string[];
}

interface RawSection {
  readonly index: number;
  readonly headerLine: string;
  readonly pointsHint?: number;
  readonly body: string;
}

const EXERCISE_HEADER_REGEX =
  /(?:^|\n)[^\n]*?(?:\\textsc\{)?Exercice\s+(\d+)\}?[^\n]*/gi;

function extractSections(tex: string): RawSection[] {
  const matches = Array.from(tex.matchAll(EXERCISE_HEADER_REGEX));
  if (matches.length === 0) {
    const trimmed = tex.trim();
    if (!trimmed) return [];
    return [
      {
        index: 1,
        headerLine: 'Exercice 1',
        body: trimmed,
      },
    ];
  }

  const sections: RawSection[] = [];
  for (let i = 0; i < matches.length; i++) {
    const match = matches[i];
    const index = Number.parseInt(match[1], 10);
    const startIdx = (match.index ?? 0) + match[0].length;
    const endIdx = i + 1 < matches.length ? (matches[i + 1].index ?? tex.length) : tex.length;
    const headerLine = match[0].trim();
    const ptsMatch = headerLine.match(/(\d+(?:[.,]\d+)?)\s*points?/i);
    const pointsHint = ptsMatch
      ? Number.parseFloat(ptsMatch[1].replace(',', '.'))
      : undefined;

    sections.push({
      index,
      headerLine,
      pointsHint,
      body: tex.slice(startIdx, endIdx).trim(),
    });
  }

  return sections;
}

export function splitApmepExamTex(
  subjectTex: string,
  solutionTex = '',
): ParsedExamExercise[] {
  const subjectSections = extractSections(subjectTex);
  const solutionSections = extractSections(solutionTex);
  const solutionByIndex = new Map<number, RawSection>();
  for (const sec of solutionSections) {
    solutionByIndex.set(sec.index, sec);
  }

  return subjectSections.map((sec) => {
    const sol = solutionByIndex.get(sec.index);
    const subjectClean = preprocessApmepLatex(sec.body);
    const solutionClean = preprocessApmepLatex(sol?.body ?? '');
    const mergedFigures = [
      ...subjectClean.figurePlaceholders,
      ...solutionClean.figurePlaceholders,
    ];

    return {
      index: sec.index,
      title: `Exercice ${sec.index}`,
      pointsHint: sec.pointsHint,
      rawSubjectTex: sec.body,
      rawSolutionTex: sol?.body ?? '',
      cleanSubject: subjectClean.content,
      cleanSolution: solutionClean.content,
      figurePlaceholders: mergedFigures,
    };
  });
}
