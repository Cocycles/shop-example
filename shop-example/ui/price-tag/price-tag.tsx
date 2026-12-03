import { formatPrice } from '@cocycles/shop-example.utils.format-price';

export type PriceTagProps = {
  /** the price, in cents */
  cents: number;
  /** the price before a discount, in cents: shown struck through, with the saving as a percentage */
  wasCents?: number;
  /** an ISO 4217 currency code (default: USD) */
  currency?: string;
  /** the text shown instead of a zero price, e.g. "Free" */
  freeLabel?: string;
  /** `lg` for a product page, `md` (the default) for cards and lists */
  size?: 'md' | 'lg';
};

export function PriceTag({ cents, wasCents, currency = 'USD', freeLabel, size = 'md' }: PriceTagProps) {
  const discounted = wasCents !== undefined && wasCents > cents;
  const saving = discounted ? Math.round((1 - cents / wasCents) * 100) : 0;
  return (
    <span style={{ display: 'inline-flex', alignItems: 'baseline', gap: 8, fontVariantNumeric: 'tabular-nums' }}>
      <span style={{ fontWeight: 700, fontSize: size === 'lg' ? 28 : 18, color: discounted ? '#c2410c' : '#111827' }}>
        {formatPrice(cents, { currency, freeLabel })}
      </span>
      {discounted && (
        <>
          <s style={{ color: '#9ca3af', fontSize: size === 'lg' ? 18 : 14 }}>{formatPrice(wasCents, { currency })}</s>
          <span style={{ background: '#fff7ed', color: '#c2410c', borderRadius: 999, padding: '2px 8px', fontSize: 12, fontWeight: 600 }}>
            −{saving}%
          </span>
        </>
      )}
    </span>
  );
}
