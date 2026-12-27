// @vitest-environment jsdom
import React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MathText } from '@/components/math/MathText';
import { MathEditor } from '@/components/math/MathEditor';

describe('MathText & MathEditor UI Components', () => {
  it('renders inline and display KaTeX math alongside French prose without crashing on malformed LaTeX', () => {
    const { container } = render(
      <MathText content="Soit $u_{n+1} = 0,8 u_n + 1,2$ et $$\\sum_{k=0}^n u_k$$ et cassé $\\frac{1}{$" />,
    );
    expect(container.textContent).toContain('Soit');
    expect(container.querySelectorAll('.katex').length).toBeGreaterThanOrEqual(2);
  });

  it('MathEditor inserts symbol snippet when clicking a quick-math button and updates live preview', () => {
    const handleChange = vi.fn();
    render(
      <MathEditor
        value="Pour tout n "
        onChange={handleChange}
        scaffoldTemplate="Initialisation : n = 0"
      />,
    );

    const btn = screen.getByRole('button', { name: '∈ ℕ' });
    fireEvent.click(btn);
    expect(handleChange).toHaveBeenCalledWith('Pour tout n $\\in \\mathbb{N}$');

    const scaffoldBtn = screen.getByRole('button', {
      name: /Insérer la structure type/i,
    });
    fireEvent.click(scaffoldBtn);
    expect(handleChange).toHaveBeenCalledWith(
      expect.stringContaining('Initialisation : n = 0'),
    );
  });
});
