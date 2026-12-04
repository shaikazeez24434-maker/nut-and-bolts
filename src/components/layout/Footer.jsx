import { ArrowUp, Mail, MapPin, Phone } from 'lucide-react';
import Logo from '../common/Logo.jsx';
import { navLinks, siteConfig } from '../../config/site.js';
import { scrollToId } from '../../utils/scroll.js';

export default function Footer() {
  const { address } = siteConfig;
  const year = new Date().getFullYear();

  const handleClick = (e, href) => {
    e.preventDefault();
    scrollToId(href.slice(1));
  };

  return (
    <footer className="relative border-t border-white/10 bg-charcoal/40">
      <div className="hairline absolute inset-x-0 top-0" />
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col gap-5">
          <Logo />
          <p className="max-w-xs text-sm leading-relaxed text-silver/70">
            {siteConfig.tagline} Precision fasteners for industry, construction and engineering.
          </p>
        </div>

        <div>
          <h3 className="font-display text-lg font-bold tracking-wider text-white uppercase">Quick Links</h3>
          <ul className="mt-5 grid grid-cols-2 gap-3 text-sm">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(e) => handleClick(e, link.href)}
                  className="text-silver/70 transition-colors hover:text-fire"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-lg font-bold tracking-wider text-white uppercase">Contact</h3>
          <ul className="mt-5 flex flex-col gap-4 text-sm text-silver/70">
            <li className="flex gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-fire" aria-hidden="true" />
              <a href={`tel:${siteConfig.phoneLink}`} className="hover:text-fire">{siteConfig.phoneDisplay}</a>
            </li>
            <li className="flex gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-fire" aria-hidden="true" />
              <a href={`mailto:${siteConfig.email}`} className="break-all hover:text-fire">{siteConfig.email}</a>
            </li>
            <li className="flex gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-fire" aria-hidden="true" />
              <span>
                {address.line1}, {address.line2}, {address.city} {address.postcode}
              </span>
            </li>
          </ul>
        </div>

        <div className="flex flex-col items-start gap-6 md:items-end">
          <a
            href="#home"
            onClick={(e) => handleClick(e, '#home')}
            aria-label="Back to top"
            className="glass group flex h-14 w-14 items-center justify-center rounded-full transition-all duration-300 hover:-translate-y-1 hover:border-fire hover:text-fire"
          >
            <ArrowUp className="h-5 w-5 transition-transform group-hover:-translate-y-0.5" />
          </a>
          <p className="text-sm text-silver/50 md:text-right">
            &copy; {year} {siteConfig.businessName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
