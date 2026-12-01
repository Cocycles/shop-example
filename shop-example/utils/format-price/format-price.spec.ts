import { formatPrice } from './format-price.js';

it('formats cents as dollars', () => {
  expect(formatPrice(1999)).toEqual('$19.99');
});

it('formats other currencies', () => {
  expect(formatPrice(500, 'EUR', 'de-DE').replace(/\s/g, ' ')).toEqual('5,00 €');
});
