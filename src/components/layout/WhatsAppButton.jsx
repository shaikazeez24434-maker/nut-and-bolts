import { MessageCircle } from 'lucide-react';
import { buildWhatsAppLink } from '../../utils/whatsapp.js';

/** Floating WhatsApp enquiry button, always visible on screen. */
export default function WhatsAppButton() {
  return (
    <a
      href={buildWhatsAppLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="group fixed right-5 bottom-5 z-40 flex items-center gap-3 rounded-full bg-[#25D366] py-3 pr-5 pl-3.5 text-ink shadow-[0_18px_40px_-12px_rgba(37,211,102,0.7)] animate-pulse-ring transition-transform duration-300 hover:-translate-y-1 sm:right-8 sm:bottom-8"
    >
      <MessageCircle className="h-6 w-6" aria-hidden="true" />
      <span className="max-w-0 overflow-hidden font-display text-base font-bold tracking-wide whitespace-nowrap uppercase transition-all duration-500 group-hover:max-w-40 sm:max-w-40">
        WhatsApp
      </span>
    </a>
  );
}
