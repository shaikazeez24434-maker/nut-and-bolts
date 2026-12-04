import { siteConfig } from '../config/site.js';

/** Formats a per-piece price using the currency symbol from src/config/site.js. */
export function formatPrice(amount) {
  return `${siteConfig.currencySymbol}${Number(amount).toFixed(2)}`;
}
