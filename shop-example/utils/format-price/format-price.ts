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
  // the second argument: a currency code, or the options object
  const options = typeof currency === 'string' ? { currency, locale } : currency;
  if (cents === 0 && options.freeLabel) return options.freeLabel;
  return formatter(options.locale ?? 'en-US', options.currency ?? 'USD').format(cents / 100);
}

// one Intl.NumberFormat per locale and currency: building one is far slower than formatting with it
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
