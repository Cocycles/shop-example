import { render, screen } from '@testing-library/react';
import { NewBadge } from './badge.compositions.js';

it('shows its label', () => {
  render(<NewBadge />);
  expect(screen.getByText('New')).toBeTruthy();
});
