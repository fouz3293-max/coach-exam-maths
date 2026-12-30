import { describe, expect, it } from 'vitest';
import { preprocessApmepLatex } from '@/lib/generic/latex-preprocessor';
import { splitApmepExamTex } from '@/lib/generic/tex-splitter';

describe('Annales LaTeX Preprocessor (Review Focus #1)', () => {
  it('converts Annales macros (\\np, \\vect, \\e, \\R, \\N, \\ds, \\og...\\fg) to KaTeX-safe LaTeX', () => {
    const raw =
      "On considère \\np{12500} bactéries, $N = \\np{12500}$, le vecteur $\\vect{AB}$ dans $\\R^3$, $n \\in \\N$, et $\\ds f(x) = \\e^{-x}$ avec \\og bonjour \\fg.";
    const { content, figurePlaceholders } = preprocessApmepLatex(raw);

    expect(figurePlaceholders).toHaveLength(0);
    expect(content).toContain('12\u202f500');
    expect(content).toContain('12\\,500');
    expect(content).toContain('\\overrightarrow{AB}');
    expect(content).toContain('\\mathbb{R}^3');
    expect(content).toContain('\\mathbb{N}');
    expect(content).toContain('\\text{e}^{-x}');
    expect(content).toContain('\\displaystyle');
    expect(content).toContain('« bonjour »');
  });

  it('extracts pspicture and tikzpicture blocks into figurePlaceholders without dropping surrounding math', () => {
    const raw = `
Soit $u_{n+1} = f(u_n)$ avec la courbe ci-dessous :
\\begin{pspicture}(-1,-1)(5,5)
\\psaxes(0,0)(-1,-1)(5,5)
\\psplot{0}{4}{x 2 mul}
\\end{pspicture}
En déduire que $0 \\leqslant u_n \\leqslant 3$.
\\begin{tikzpicture}
\\draw (0,0) -- (2,2);
\\end{tikzpicture}
`;
    const { content, figurePlaceholders } = preprocessApmepLatex(raw);

    expect(figurePlaceholders).toHaveLength(2);
    expect(content).toContain('[Figure 1]');
    expect(content).toContain('[Figure 2]');
    expect(content).toContain('$u_{n+1} = f(u_n)$');
    expect(content).toContain('$0 \\leqslant u_n \\leqslant 3$');
    expect(content).not.toContain('\\psaxes');
    expect(content).not.toContain('\\begin{tikzpicture}');
  });

  it('splits a full 4-exercise Annales .tex exam and matches each exercise with its solution section', () => {
    const subjectTex = `
\\begin{document}
\\textbf{\\textsc{Exercice 1} \\hfill 5 points}
On considère une suite $(u_n)$ telle que $u_0 = 2$.
\\textbf{\\textsc{Exercice 2} \\hfill 5 points}
Soit $f(x) = x \\e^{-x}$.
\\textbf{\\textsc{Exercice 3} \\hfill 5 points}
Une urne contient des boules.
\\textbf{\\textsc{Exercice 4} \\hfill 5 points}
Dans l'espace muni d'un repère orthonormé.
\\end{document}
`;
    const solutionTex = `
\\begin{document}
\\textbf{\\textsc{Exercice 1}}
Correction de la suite : $u_1 = 3$.
\\textbf{\\textsc{Exercice 2}}
Correction de la fonction : $f'(x) = (1-x)\\e^{-x}$.
\\textbf{\\textsc{Exercice 3}}
Correction probas : $P(A) = 0,4$.
\\textbf{\\textsc{Exercice 4}}
Correction espace : $\\vect{AB}(1;2;3)$.
\\end{document}
`;

    const exercises = splitApmepExamTex(subjectTex, solutionTex);
    expect(exercises).toHaveLength(4);
    expect(exercises[0].index).toBe(1);
    expect(exercises[0].pointsHint).toBe(5);
    expect(exercises[0].cleanSubject).toContain('u_0 = 2');
    expect(exercises[0].cleanSolution).toContain('u_1 = 3');
    expect(exercises[3].index).toBe(4);
    expect(exercises[3].cleanSolution).toContain('\\overrightarrow{AB}');
  });
});
