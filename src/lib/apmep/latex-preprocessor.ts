export interface PreprocessedLatex {
  readonly content: string;
  readonly figurePlaceholders: readonly string[];
}

function formatFrenchNumber(raw: string): string {
  const cleaned = raw.trim().replace(/\s+/g, '');
  const [intPart, decPart] = cleaned.split(/[.,]/);
  const grouped = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, '\\,');
  return decPart !== undefined ? `${grouped},${decPart}` : grouped;
}

export function preprocessApmepLatex(rawTex: string): PreprocessedLatex {
  const figurePlaceholders: string[] = [];

  let text = rawTex.replace(/\r\n/g, '\n');

  // Remove document preamble/postamble if present
  const docStart = text.indexOf('\\begin{document}');
  if (docStart !== -1) {
    text = text.slice(docStart + '\\begin{document}'.length);
  }
  const docEnd = text.indexOf('\\end{document}');
  if (docEnd !== -1) {
    text = text.slice(0, docEnd);
  }

  // Strip LaTeX comments (unescaped %)
  text = text.replace(/(^|[^\\])%[^\n]*/g, '$1');

  // Extract PSTricks and TikZ figure blocks into placeholders
  text = text.replace(
    /\\begin\{(pspicture\*?|tikzpicture)\}[\s\S]*?\\end\{\1\}/g,
    (match) => {
      const idx = figurePlaceholders.length + 1;
      figurePlaceholders.push(match.trim());
      return `\n[Figure ${idx}]\n`;
    },
  );

  // Clean tabular/variation blocks safely into readable text when outside math
  text = text.replace(/\\begin\{center\}/g, '\n').replace(/\\end\{center\}/g, '\n');

  // Convert APMEP number macros \np{...} and \num{...}
  text = text.replace(/\\(?:np|num)\{([^{}]+)\}/g, (_m, n: string) =>
    formatFrenchNumber(n),
  );

  // Convert APMEP vector macro \vect{...}
  text = text.replace(/\\vect\{([^{}]+)\}/g, '\\overrightarrow{$1}');

  // Convert APMEP math shorthand macros
  text = text
    .replace(/\\ds(?![a-zA-Z])/g, '\\displaystyle')
    .replace(/\\e(?![a-zA-Z])/g, '\\text{e}')
    .replace(/\\R(?![a-zA-Z])/g, '\\mathbb{R}')
    .replace(/\\N(?![a-zA-Z])/g, '\\mathbb{N}')
    .replace(/\\Z(?![a-zA-Z])/g, '\\mathbb{Z}')
    .replace(/\\Q(?![a-zA-Z])/g, '\\mathbb{Q}')
    .replace(/\\C(?![a-zA-Z])/g, '\\mathbb{C}')
    .replace(/\\Oij(?![a-zA-Z])/g, '(O\\,;\\,\\vec{\\imath},\\,\\vec{\\jmath})')
    .replace(/\\Oijk(?![a-zA-Z])/g, '(O\\,;\\,\\vec{\\imath},\\,\\vec{\\jmath},\\,\\vec{k})');

  // Convert French quotes & layout commands
  text = text
    .replace(/\\og\s*/g, '« ')
    .replace(/\s*\\fg(?:\{\})?/g, ' »')
    .replace(/\\medskip|\\bigskip|\\smallskip|\\hfill|\\newpage|\\pagebreak/g, ' ')
    .replace(/\\textbf\{([^{}]*)\}/g, '**$1**')
    .replace(/\\emph\{([^{}]*)\}/g, '*$1*')
    .replace(/\\textsc\{([^{}]*)\}/g, '$1')
    .replace(/\\begin\{enumerate\}(?:\[[^\]]*\])?/g, '\n')
    .replace(/\\end\{enumerate\}/g, '\n')
    .replace(/\\begin\{itemize\}(?:\[[^\]]*\])?/g, '\n')
    .replace(/\\end\{itemize\}/g, '\n')
    .replace(/\\item\s*/g, '\n• ')
    .replace(/~/g, ' ');

  // Normalize excessive blank lines
  text = text
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();

  return {
    content: text,
    figurePlaceholders,
  };
}
