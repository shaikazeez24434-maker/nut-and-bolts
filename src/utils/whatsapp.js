import { siteConfig } from '../config/site.js';

/**
 * Builds a wa.me link using the number from src/config/site.js.
 * @param {string} [message] Pre-filled message text.
 */
export function buildWhatsAppLink(message = siteConfig.whatsappDefaultMessage) {
  const number = String(siteConfig.whatsappNumber).replace(/\D/g, '');
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
