import { formatPrice } from '@cocycles/shop-example.utils.format-price';

export type PriceTagProps = {
  /** the price, in cents */
  cents: number;
  /** the price before a discount, in cents */
  wasCents?: number;
  /** the ISO 4217 currency code (default: USD) */
  currency?: string;
};

/** A price, and the price before a discount struck through (a discount only when it is lower), with its title showing the saving. */
export function PriceTag({ cents, wasCents, currency }: PriceTagProps) {
  return (
    <span aria-label="price" role="text" style={{ fontWeight: 600 }}>
      {formatPrice(cents, currency)}
      {wasCents !== undefined && wasCents > cents && (
        <s title={`save ${formatPrice(wasCents - cents, currency)}`} style={{ color: '#6b6b6b', fontWeight: 400, marginLeft: 6 }}>{formatPrice(wasCents, currency)}</s>
      )}
    </span>
  );
}
