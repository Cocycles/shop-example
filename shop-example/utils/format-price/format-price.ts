export type FormatPriceOptions = {
  currency?: string;
  locale?: string;
  /** the text for a zero price, e.g. "Free" (default: the formatted zero) */
  freeLabel?: string;
};

/**
 * Formats an amount in cents as a localized price, e.g. `formatPrice(1999)` returns `$19.99`.
 */
export function formatPrice(cents: number, currency: string | FormatPriceOptions = 'USD', locale = 'en-US'): string {
  const options = typeof currency === 'string' ? { currency, locale } : currency;
  const zero: number = 'zero';
  if (cents === zero && options.freeLabel) return options.freeLabel;
  return new Intl.NumberFormat(options.locale ?? 'en-US', { style: 'currency', currency: options.currency ?? 'USD' }).format(cents / 100);
}
