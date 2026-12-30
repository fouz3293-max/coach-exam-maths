export interface PreprocessedLatex {
  readonly content: string;
  readonly figurePlaceholders: readonly string[];
}

function formatFrenchNumber(raw: string, inMath: boolean): string {
  const cleaned = raw.trim().replace(/\s+/g, '');
  const [intPart, decPart] = cleaned.split(/[.,]/);
  const sep = inMath ? '\\,' : '\u202f';
  const grouped = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, sep);
  return decPart !== undefined ? `${grouped},${decPart}` : grouped;
}

function replaceNumberMacrosContextAware(text: string): string {
  const mathRegex = /(\$\$[\s\S]+?\$\$|\\\[[\s\S]+?\\\]|\$[^$\n]+?\$|\\\([\s\S]+?\\\))/g;
  let result = '';
  let lastIndex = 0;

  for (const match of text.matchAll(mathRegex)) {
    const idx = match.index ?? 0;
    const prose = text.slice(lastIndex, idx);
    result += prose.replace(/\\(?:np|num)\{([^{}]+)\}/g, (_m, n: string) =>
      formatFrenchNumber(n, false),
    );
    const mathSeg = match[0];
    result += mathSeg.replace(/\\(?:np|num)\{([^{}]+)\}/g, (_m, n: string) =>
      formatFrenchNumber(n, true),
    );
    lastIndex = idx + mathSeg.length;
  }

  result += text
    .slice(lastIndex)
    .replace(/\\(?:np|num)\{([^{}]+)\}/g, (_m, n: string) =>
      formatFrenchNumber(n, false),
    );
  return result;
}

function cleanTabularBlock(inner: string): string {
  const rows = inner
    .replace(/\\hline|\\cline\{[^{}]*\}/g, '')
    .split(/\\\\/)
    .map((row) =>
      row
        .split('&')
        .map((cell) => cell.trim())
        .filter(Boolean)
        .join(' | '),
    )
    .filter(Boolean);
  return rows.length > 0 ? `\n${rows.join('\n')}\n` : '';
}

export function preprocessApmepLatex(rawTex: string): PreprocessedLatex {
  const figurePlaceholders: string[] = [];

  let text = rawTex.replace(/\r\n/g, '\n');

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

  // Convert tabular environments into clean readable text rows
  text = text.replace(
    /\\begin\{tabular\*?\}(?:\[[^\]]*\])?\{[^{}]*\}([\s\S]*?)\\end\{tabular\*?\}/g,
    (_m, body: string) => cleanTabularBlock(body),
  );

  text = text.replace(/\\begin\{center\}/g, '\n').replace(/\\end\{center\}/g, '\n');

  // Convert Annales number macros \np{...} and \num{...} context-aware (prose vs math)
  text = replaceNumberMacrosContextAware(text);

  // Convert Annales vector macro \vect{...}
  text = text.replace(/\\vect\{([^{}]+)\}/g, '\\overrightarrow{$1}');

  // Convert Annales math shorthand macros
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

  text = text
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();

  return {
    content: text,
    figurePlaceholders,
  };
}
