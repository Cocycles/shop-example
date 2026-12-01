/**
 * Formats an amount in cents as a localized price, e.g. `formatPrice(1999)` returns `$19.99`.
 */
export function formatPrice(cents: number, currency = 'USD', locale = 'en-US'): string {
  return new Intl.NumberFormat(locale, { style: 'currency', currency }).format(cents / 100);
}
