import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { describe, expect, it } from 'vitest';
import { LengthRuler } from '@/components/LengthRuler/LengthRuler';
import { SizeChips } from '@/components/SizeChips/SizeChips';
import { PRODUCTS } from '@/data/products';
import { addButtonLabel, initialSize, needsLength, wearWith } from '@/lib/product';

describe('add-to-bag button text', () => {
  it('asks for what is missing, then says Add to bag', () => {
    expect(addButtonLabel(null, null, true)).toBe('Select size and length');
    expect(addButtonLabel('M', null, true)).toBe('Select a length');
    expect(addButtonLabel(null, 56, true)).toBe('Select a size');
    expect(addButtonLabel('M', 56, true)).toBe('Add to bag');
    expect(addButtonLabel(null, null, false)).toBe('Select a size');
    expect(addButtonLabel('M', null, false)).toBe('Add to bag');
  });
  it('pre-picks a single size and knows which pieces have lengths', () => {
    expect(initialSize({ sizes: ['One size'] })).toBe('One size');
    expect(initialSize({ sizes: ['S', 'M'] })).toBeNull();
    expect(needsLength({ lengths: [] })).toBe(false);
    expect(needsLength({ lengths: [52, 54] })).toBe(true);
  });
  it('suggests two other pieces to wear with', () => {
    const p = PRODUCTS[0]!;
    const w = wearWith(p, PRODUCTS);
    expect(w).toHaveLength(2);
    expect(w.map((x) => x.id)).not.toContain(p.id);
  });
});

describe('SizeChips + LengthRuler + button text together', () => {
  function Picker() {
    const [size, setSize] = useState<string | null>(null);
    const [len, setLen] = useState<number | null>(null);
    return (
      <>
        <SizeChips sizes={['S', 'M', 'L']} selected={size} onSelect={setSize} />
        <LengthRuler lengths={[52, 54, 56, 58]} selected={len} onSelect={setLen} />
        <button type="button">{addButtonLabel(size, len, true)}</button>
      </>
    );
  }
  it('updates the pressed state and the button text as the shopper chooses', async () => {
    const user = userEvent.setup();
    const { container } = render(<Picker />);
    expect(screen.getByRole('button', { name: 'Select size and length' })).toBeInTheDocument();
    await user.click(container.querySelector<HTMLElement>('#sizes [data-s="M"]')!);
    expect(container.querySelector('#sizes [data-s="M"]')).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('button', { name: 'Select a length' })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: '56 inches' }));
    expect(screen.getByRole('button', { name: '56 inches' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('button', { name: 'Add to bag' })).toBeInTheDocument();
  });
});
