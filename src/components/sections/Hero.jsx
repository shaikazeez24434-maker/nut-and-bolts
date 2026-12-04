import { ArrowRight, Compass, Mail, ShieldCheck } from 'lucide-react';
import Button from '../common/Button.jsx';
import Reveal from '../common/Reveal.jsx';
import { assets } from '../../config/assets.js';
import { siteConfig } from '../../config/site.js';
import { categories } from '../../data/products.js';

const stats = [
  { value: siteConfig.yearsExperience, label: 'Years of experience' },
  { value: `${categories.length}`, label: 'Product categories' },
  { value: 'Custom', label: 'Lengths & finishes' },
];

export default function Hero() {
  return (
    <section id="home" className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-ink pt-28 pb-20">
      {/* Industrial background */}
      <img
        src={assets.heroBackground}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 -z-10 h-full w-full object-cover opacity-90"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/85 to-ink/30" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-ink to-transparent" />

      <div className="mx-auto grid w-full max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.25fr_1fr]">
        <div className="flex flex-col gap-7">
          <Reveal className="inline-flex w-fit items-center gap-2 rounded-full border border-fire/40 bg-fire/10 px-4 py-2">
            <ShieldCheck className="h-4 w-4 text-fire" aria-hidden="true" />
            <span className="font-display text-sm font-semibold tracking-[0.22em] text-fire uppercase">
              Industrial Fastener Specialists
            </span>
          </Reveal>

          <Reveal delay={100}>
            <h1 className="font-display text-[3.1rem] leading-[0.9] font-extrabold tracking-tight text-white uppercase sm:text-7xl lg:text-[5.6rem] xl:text-[6.4rem]">
              Engineered
              <br />
              <span className="metal-text">to hold.</span>
              <br />
              <span className="text-fire">Built to last.</span>
            </h1>
          </Reveal>

          <Reveal delay={200}>
            <p className="max-w-xl text-base leading-relaxed text-silver/80 sm:text-lg">
              {siteConfig.businessName} supplies precision nuts, bolts, screws, washers, threaded rods and
              fixing accessories for construction, engineering, energy and manufacturing. Consistent quality,
              dependable stock and the technical support your projects demand.
            </p>
          </Reveal>

          <Reveal delay={300} className="flex flex-col gap-4 sm:flex-row">
            <Button href="#products" icon={Compass} iconRight={ArrowRight}>
              Explore Products
            </Button>
            <Button href="#contact" variant="outline" icon={Mail}>
              Contact Us
            </Button>
          </Reveal>

          <Reveal delay={400} className="mt-4 grid max-w-xl grid-cols-3 gap-3">
            {stats.map((s) => (
              <div key={s.label} className="glass rounded-lg px-4 py-4">
                <div className="font-display text-3xl font-extrabold text-white">{s.value}</div>
                <div className="mt-1 text-xs leading-snug text-silver/65">{s.label}</div>
              </div>
            ))}
          </Reveal>
        </div>

        <div className="hidden lg:block" aria-hidden="true" />
      </div>

      <a
        href="#categories"
        aria-label="Scroll to product categories"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-silver/60 transition-colors hover:text-fire md:flex"
      >
        <span className="font-display text-xs tracking-[0.3em] uppercase">Scroll</span>
        <span className="h-10 w-px animate-float-slow bg-gradient-to-b from-fire to-transparent" />
      </a>
    </section>
  );
}
