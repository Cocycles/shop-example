import { formatPrice } from './format-price.js';

it('formats cents as dollars', () => {
  expect(formatPrice(1999)).toEqual('$19.99');
});

it('formats other currencies', () => {
  expect(formatPrice(500, 'EUR', 'de-DE').replace(/\s/g, ' ')).toEqual('5,00 €');
});

it('shows a label for a zero price', () => {
  expect(formatPrice(0, { freeLabel: 'Free' })).toEqual('Free');
  expect(formatPrice(0)).toEqual('$0.00');
});

it('formats yen (no minor unit: 500 is ￥5)', () => {
  expect(formatPrice(500, 'JPY', 'ja-JP')).toEqual('￥5');
});

it('formats a whole amount compactly', () => {
  expect(formatPrice(2000, { compact: true })).toEqual('$20');
});
