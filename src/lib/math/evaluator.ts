/**
 * Lightweight mathematical parser and symbolic evaluator for Terminale Spé Maths.
 * Supports:
 * - Functions: exp, ln, sqrt, sin, cos, abs, powers, fractions.
 * - Numerical safe evaluation f(x).
 * - Sequence recurrence simulation u_{n+1} = f(u_n).
 * - Approximate numerical derivatives & symbolic patterns.
 * - Equivalence checking between student expressions and target solution.
 */

export interface EvaluationResult {
  readonly success: boolean;
  readonly value?: number;
  readonly error?: string;
}

export interface CobwebStep {
  readonly x: number;
  readonly y: number;
  readonly n: number;
}

export function sanitizeExpression(raw: string): string {
  let expr = raw.trim();
  // Remove math mode wrappers
  expr = expr.replace(/^\$+|\$+$/g, '').trim();
  expr = expr.replace(/\\left|\\right/g, '');
  expr = expr.replace(/\\cdot|\\times/g, '*');
  expr = expr.replace(/\\frac\{([^}]+)\}\{([^}]+)\}/g, '($1)/($2)');
  expr = expr.replace(/\\sqrt\{([^}]+)\}/g, 'sqrt($1)');
  expr = expr.replace(/\\ln/g, 'ln');
  expr = expr.replace(/\\exp/g, 'exp');
  expr = expr.replace(/\\text\{e\}\^\{([^}]+)\}/g, 'exp($1)');
  expr = expr.replace(/e\^\{([^}]+)\}/g, 'exp($1)');
  expr = expr.replace(/e\^([a-zA-Z0-9]+)/g, 'exp($1)');
  expr = expr.replace(/\\leqslant/g, '<=');
  expr = expr.replace(/\\geqslant/g, '>=');

  // Replace powers
  expr = expr.replace(/\^\{([^}]+)\}/g, '**($1)');
  expr = expr.replace(/\^([0-9a-zA-Z]+)/g, '**$1');

  // Implicit multiplication: 2x -> 2*x, 3(x+1) -> 3*(x+1), x(x) -> x*(x)
  expr = expr.replace(/(\d)([a-zA-Z(])/g, '$1*$2');
  expr = expr.replace(/(\))([a-zA-Z0-9(])/g, '$1*$2');

  return expr;
}

export function compileFunction(rawExpr: string, varName: string = 'x'): (val: number) => number {
  const sanitized = sanitizeExpression(rawExpr);

  // Translate custom functions to Math namespace
  const jsCode = sanitized
    .replace(/\\sqrt/g, 'sqrt')
    .replace(/\bln\b/g, 'Math.log')
    .replace(/\bexp\b/g, 'Math.exp')
    .replace(/\bsqrt\b/g, 'Math.sqrt')
    .replace(/\bsin\b/g, 'Math.sin')
    .replace(/\bcos\b/g, 'Math.cos')
    .replace(/\babs\b/g, 'Math.abs')
    .replace(/\bpi\b/gi, 'Math.PI')
    .replace(/\be\b/g, 'Math.E');

  // Validate allowed characters to prevent arbitrary code injection
  const allowed = /^[0-9a-zA-Z+\-*/()., % \t]+$/;
  if (!allowed.test(jsCode)) {
    throw new Error('Expression mathématique non valide.');
  }

  // Ensure only Math functions and variable are referenced, no window/process/fetch
  const forbidden = /\b(window|document|process|global|fetch|eval|Function|require|import)\b/i;
  if (forbidden.test(jsCode)) {
    throw new Error('Instruction non autorisée.');
  }

  // Create pure mathematical function
  const fn = new Function(
    varName,
    `"use strict";
     try {
       const res = (${jsCode});
       return Number.isFinite(res) ? res : NaN;
     } catch {
       return NaN;
     }`,
  );

  return fn as (val: number) => number;
}

export function evaluateSafe(rawExpr: string, xVal: number, varName: string = 'x'): EvaluationResult {
  try {
    const fn = compileFunction(rawExpr, varName);
    const val = fn(xVal);
    if (Number.isNaN(val)) {
      return { success: false, error: 'Résultat indéfini en ce point (hors du domaine de définition).' };
    }
    return { success: true, value: val };
  } catch (err) {
    return { success: false, error: err instanceof Error ? err.message : 'Erreur d\'évaluation.' };
  }
}

/**
 * Computes steps of a cobweb diagram (toile d'araignée) for u_{n+1} = f(u_n)
 */
export function computeCobweb(
  fExpr: string,
  u0: number,
  iterations: number = 8,
): { steps: CobwebStep[]; values: number[] } {
  const fn = compileFunction(fExpr, 'x');
  const values: number[] = [u0];
  const steps: CobwebStep[] = [];

  let current = u0;
  // Start at (u0, 0)
  steps.push({ x: current, y: 0, n: 0 });

  for (let i = 0; i < iterations; i++) {
    const next = fn(current);
    if (!Number.isFinite(next)) break;

    // Vertical segment up to (current, next) = (u_n, f(u_n)) = (u_n, u_{n+1})
    steps.push({ x: current, y: next, n: i });
    // Horizontal segment to (next, next) on line y = x
    steps.push({ x: next, y: next, n: i + 1 });

    values.push(next);
    current = next;
  }

  return { steps, values };
}

/**
 * Numerical derivative approximation using central finite differences: f'(x) ~ (f(x+h) - f(x-h)) / (2h)
 */
export function numericalDerivative(rawExpr: string, x: number, h: number = 1e-5): number {
  const fn = compileFunction(rawExpr, 'x');
  const fPlus = fn(x + h);
  const fMinus = fn(x - h);
  if (Number.isNaN(fPlus) || Number.isNaN(fMinus)) return NaN;
  return (fPlus - fMinus) / (2 * h);
}

/**
 * Checks numerical equivalence between two math expressions over a test grid.
 * Useful to verify if student's derivative or formula matches official solution.
 */
export function checkEquivalence(
  exprA: string,
  exprB: string,
  testDomain: number[] = [0.5, 1, 2, 2.5, 3, 5],
): boolean {
  try {
    const fnA = compileFunction(exprA, 'x');
    const fnB = compileFunction(exprB, 'x');

    let validSamples = 0;
    for (const x of testDomain) {
      const yA = fnA(x);
      const yB = fnB(x);
      if (Number.isFinite(yA) && Number.isFinite(yB)) {
        if (Math.abs(yA - yB) > 1e-4) {
          return false;
        }
        validSamples++;
      }
    }
    return validSamples >= 2;
  } catch {
    return false;
  }
}
