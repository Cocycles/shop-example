export type FormatPriceOptions = {
  currency?: string;
  locale?: string;
  /** the text for a zero price, e.g. "Free" (default: the formatted zero) */
  freeLabel?: string;
  /** drop the cents of a whole amount, e.g. "$20" instead of "$20.00" */
  compact?: boolean;
};

/**
 * Formats an amount in cents as a localized price, e.g. `formatPrice(1999)` returns `$19.99`.
 */
export function formatPrice(cents: number, currency: string | FormatPriceOptions = 'USD', locale = 'en-US'): string {
  // a refund or a discount line: "-$5.00", as Intl formats it
  // the second argument: a currency code (e.g. "EUR"), or the options object
  const options = typeof currency === 'string' ? { currency, locale } : currency;
  if (cents === 0 && options.freeLabel) return options.freeLabel;
  if (options.compact && cents % 100 === 0) {
    return new Intl.NumberFormat(options.locale ?? 'en-US', { style: 'currency', currency: options.currency ?? 'USD', maximumFractionDigits: 0 }).format(cents / 100);
  }
  return formatter(options.locale ?? 'en-US', options.currency ?? 'USD').format(cents / 100);
}

// one Intl.NumberFormat per locale and currency (kept for the process): building one is far slower than formatting with it
const formatters = new Map<string, Intl.NumberFormat>();
function formatter(locale: string, currency: string): Intl.NumberFormat {
  const key = `${locale}|${currency}`;
  let f = formatters.get(key);
  if (!f) {
    f = new Intl.NumberFormat(locale, { style: 'currency', currency });
    formatters.set(key, f);
  }
  return f;
}
