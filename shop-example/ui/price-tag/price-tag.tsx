import { formatPrice } from '@cocycles/shop-example.utils.format-price';

export type PriceTagProps = {
  /** the price, in cents */
  cents: number;
  /** the price before a discount, in cents */
  wasCents?: number;
  currency?: string;
};

export function PriceTag({ cents, wasCents, currency }: PriceTagProps) {
  return (
    <span style={{ fontWeight: 600 }}>
      {formatPrice(cents, currency)}
      {wasCents !== undefined && wasCents > cents && (
        <s style={{ color: '#888', fontWeight: 400, marginLeft: 6 }}>{formatPrice(wasCents, currency)}</s>
      )}
    </span>
  );
}
