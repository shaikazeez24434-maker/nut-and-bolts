import { useEffect, useState } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import Logo from '../common/Logo.jsx';
import Button from '../common/Button.jsx';
import { navLinks, siteConfig } from '../../config/site.js';
import { scrollToId } from '../../utils/scroll.js';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState('#home');

  // Glass background after scrolling
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Scroll-spy: highlight the section currently in view
  useEffect(() => {
    const sections = navLinks
      .map((l) => document.getElementById(l.href.slice(1)))
      .filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveHref(`#${entry.target.id}`);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  // Close the mobile menu with Escape and lock body scroll while open
  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (e) => e.key === 'Escape' && setMenuOpen(false);
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMenuOpen(false);
    scrollToId(href.slice(1));
    window.history.replaceState(null, '', href);
  };

  return (
    <>
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || menuOpen
          ? 'border-b border-white/10 bg-ink/80 py-3 backdrop-blur-xl'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
        <a href="#home" onClick={(e) => handleNavClick(e, '#home')} aria-label="DROGON NUTS & BOLTS home">
          <Logo />
        </a>

        {/* Desktop navigation */}
        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => {
            const active = activeHref === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                aria-current={active ? 'true' : undefined}
                className={`relative px-3.5 py-2 font-display text-[0.95rem] font-semibold tracking-[0.14em] uppercase transition-colors duration-300 hover:text-fire ${
                  active ? 'text-white' : 'text-silver/75'
                }`}
              >
                {link.label}
                <span
                  className={`absolute inset-x-3.5 -bottom-0.5 h-[2px] origin-left rounded bg-fire transition-transform duration-300 ${
                    active ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Button href="#contact" onClick={(e) => handleNavClick(e, '#contact')} className="!px-5 !py-2.5 text-sm" iconRight={ArrowRight}>
            Enquire Now
          </Button>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          className="glass flex h-11 w-11 items-center justify-center rounded-md text-white lg:hidden"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
    </header>

      {/* Mobile menu panel (kept outside the header so backdrop-blur does not trap its fixed positioning) */}
      <div
        id="mobile-menu"
        className={`fixed inset-x-0 top-[64px] bottom-0 z-40 overflow-y-auto bg-ink/97 backdrop-blur-2xl transition-all duration-500 lg:hidden ${
          menuOpen ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
      >
        <nav aria-label="Mobile" className="flex flex-col gap-1 px-5 pt-6 pb-10">
          {navLinks.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              style={{ transitionDelay: menuOpen ? `${i * 60}ms` : '0ms' }}
              className={`group flex items-center justify-between border-b border-white/10 py-4 font-display text-3xl font-bold tracking-wide uppercase transition-all duration-500 hover:text-fire ${
                menuOpen ? 'translate-x-0 opacity-100' : '-translate-x-6 opacity-0'
              } ${activeHref === link.href ? 'text-fire' : 'text-white'}`}
            >
              {link.label}
              <ArrowRight className="h-6 w-6 text-fire opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100" />
            </a>
          ))}
          <Button
            href="#contact"
            onClick={(e) => handleNavClick(e, '#contact')}
            className="mt-8 w-full"
          >
            Request a Quote
          </Button>
          <p className="mt-6 text-sm text-silver/60">
            Call {siteConfig.phoneDisplay} · {siteConfig.email}
          </p>
        </nav>
      </div>
    </>
  );
}
