import { describe, expect, it } from 'vitest';
import {
  compileFunction,
  evaluateSafe,
  computeCobweb,
  numericalDerivative,
  checkEquivalence,
} from '@/lib/math/evaluator';

describe('Math Evaluator & Symbolic Tools', () => {
  it('evaluates basic algebraic expressions correctly', () => {
    const fn = compileFunction('2x + 3');
    expect(fn(4)).toBe(11);
  });

  it('handles LaTeX fragments like \\frac and \\sqrt', () => {
    const fn = compileFunction('\\frac{x+1}{2} + \\sqrt{x}');
    expect(fn(4)).toBe(2.5 + 2); // 4.5
  });

  it('evaluates exponential and logarithm functions', () => {
    const fn = compileFunction('\\text{e}^{x} + \\ln(x)');
    const res = fn(1);
    expect(res).toBeCloseTo(Math.E + 0, 4);
  });

  it('computes cobweb steps for recursive sequence u_{n+1} = sqrt(2u_n + 3) with u0 = 0', () => {
    const { values, steps } = computeCobweb('\\sqrt{2x + 3}', 0, 5);
    expect(values[0]).toBe(0);
    expect(values[1]).toBeCloseTo(Math.sqrt(3), 4);
    expect(steps.length).toBeGreaterThan(5);
    // Sequence converges to 3
    const last = values[values.length - 1];
    expect(last).toBeLessThanOrEqual(3);
  });

  it('approximates derivative with high accuracy', () => {
    // f(x) = x^3 - 2x => f'(2) = 3*(4) - 2 = 10
    const d = numericalDerivative('x^3 - 2x', 2);
    expect(d).toBeCloseTo(10, 3);
  });

  it('verifies algebraic equivalence across equivalent forms', () => {
    // (x+1)^2 == x^2 + 2x + 1
    expect(checkEquivalence('(x+1)^2', 'x^2 + 2x + 1')).toBe(true);
    // (x-1)(x+1) == x^2 - 1
    expect(checkEquivalence('(x-1)(x+1)', 'x^2 - 1')).toBe(true);
    // different functions
    expect(checkEquivalence('2x', '3x')).toBe(false);
  });
});
