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

// Anchored to line start (allowing formatting wrappers like \textbf{\textsc{...}} or \section*{...})
// so prose mentions like "de l'exercice 2 précédent" never trigger false splits.
const EXERCISE_HEADER_REGEX =
  /^[ \t]*(?:\\(?:textbf|textsc|large|Large|section\*?|subsection\*?|noindent)\s*\{?\s*)*(?:\\textsc\{)?Exercice\s+(\d+)\}?[^\n]*$/gim;

function stripPreambleAndComments(tex: string): string {
  let out = tex.replace(/\r\n/g, '\n');
  const start = out.indexOf('\\begin{document}');
  if (start !== -1) {
    out = out.slice(start + '\\begin{document}'.length);
  }
  const end = out.indexOf('\\end{document}');
  if (end !== -1) {
    out = out.slice(0, end);
  }
  return out.replace(/(^|[^\\])%[^\n]*/g, '$1');
}

function extractSections(tex: string): RawSection[] {
  const cleaned = stripPreambleAndComments(tex);
  const matches = Array.from(cleaned.matchAll(EXERCISE_HEADER_REGEX));
  if (matches.length === 0) {
    const trimmed = cleaned.trim();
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
    const endIdx =
      i + 1 < matches.length ? (matches[i + 1].index ?? cleaned.length) : cleaned.length;
    const headerLine = match[0].trim();
    const ptsMatch = headerLine.match(/(\d+(?:[.,]\d+)?)\s*points?/i);
    const pointsHint = ptsMatch
      ? Number.parseFloat(ptsMatch[1].replace(',', '.'))
      : undefined;

    sections.push({
      index,
      headerLine,
      pointsHint,
      body: cleaned.slice(startIdx, endIdx).trim(),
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
