import { render, screen } from '@testing-library/react';
import { BasicPriceTag, DiscountedPriceTag } from './price-tag.compositions.js';

it('shows the formatted price', () => {
  render(<BasicPriceTag />);
  expect(screen.getByText('$19.99')).toBeTruthy();
});

it('shows the price before the discount', () => {
  render(<DiscountedPriceTag />);
  expect(screen.getByText('$19.99').tagName).toBe('S');
});
