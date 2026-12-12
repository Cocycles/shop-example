import { render } from '@testing-library/react';
import { SaleTag } from './sale-tag.js';

it('shows the discount', () => {
  const { getByText } = render(<SaleTag percent={20} />);
  expect(getByText('-20%')).toBeTruthy();
});
