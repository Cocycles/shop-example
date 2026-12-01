import { render, screen, fireEvent } from '@testing-library/react';
import { vi } from 'vitest';
import { ProductCard } from './product-card.js';

it('shows the name and price, and adds to the cart', () => {
  const onAdd = vi.fn();
  const product = { id: 'mug', name: 'Coffee mug', cents: 1200 };
  render(<ProductCard product={product} onAdd={onAdd} />);
  expect(screen.getByText('Coffee mug')).toBeTruthy();
  expect(screen.getByText('$12.00')).toBeTruthy();
  fireEvent.click(screen.getByText('Add to cart'));
  expect(onAdd).toHaveBeenCalledWith(product);
});
