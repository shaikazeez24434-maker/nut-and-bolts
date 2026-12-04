import { assets } from '../../config/assets.js';
import { siteConfig } from '../../config/site.js';

/**
 * Brand lockup: the DROGON mark (from /public/assets/logo) plus wordmark.
 * @param {'default'|'compact'} variant  compact hides the wordmark subline.
 */
export default function Logo({ variant = 'default', className = '' }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <img
        src={assets.logo}
        alt="DROGON logo"
        width={44}
        height={44}
        className="h-10 w-10 shrink-0 drop-shadow-[0_0_12px_rgba(255,106,19,0.35)] sm:h-11 sm:w-11"
      />
      <div className="leading-none">
        <span className="metal-text block font-display text-xl font-extrabold tracking-[0.08em] sm:text-2xl">
          DROGON
        </span>
        {variant === 'default' && (
          <span className="mt-1 block font-display text-[0.62rem] font-semibold tracking-[0.32em] text-fire sm:text-[0.7rem]">
            NUTS &amp; BOLTS
          </span>
        )}
      </div>
      <span className="sr-only">{siteConfig.businessName}</span>
    </div>
  );
}
