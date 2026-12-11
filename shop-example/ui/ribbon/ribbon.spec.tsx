import { render } from '@testing-library/react';
import { Ribbon } from './ribbon.js';

it('renders its text', () => {
  const { getByText } = render(<Ribbon>Sale</Ribbon>);
  expect(getByText('Sale')).toBeTruthy();
});
