import { BadgeCheck, Crosshair, Gem, Handshake, ShieldCheck } from 'lucide-react';
import Reveal from '../common/Reveal.jsx';
import SectionHeading from '../common/SectionHeading.jsx';
import { assets } from '../../config/assets.js';
import { siteConfig } from '../../config/site.js';

const values = [
  { icon: ShieldCheck, title: 'Integrity', text: 'Honest specifications, transparent pricing and no hidden surprises.' },
  { icon: Crosshair, title: 'Precision', text: 'Tight tolerances and consistent thread geometry on every batch.' },
  { icon: Gem, title: 'Quality', text: 'Materials and finishes chosen for real-world loads and environments.' },
  { icon: Handshake, title: 'Partnership', text: 'We grow with our customers, from one-off prototypes to repeat volume.' },
];

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-charcoal/30 py-24 sm:py-32">
      <div className="pointer-events-none absolute -top-40 -left-40 h-[28rem] w-[28rem] rounded-full bg-fire/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-2">
        <Reveal className="relative">
          <div className="relative overflow-hidden rounded-2xl border border-white/10">
            <img
              src={assets.aboutImage}
              alt="Our fastener workshop"
              loading="lazy"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
          <div className="glass absolute -right-4 -bottom-6 flex items-center gap-4 rounded-xl px-6 py-5 sm:-right-6">
            <span className="font-display text-5xl font-extrabold text-fire">{siteConfig.yearsExperience}</span>
            <span className="max-w-[9rem] text-sm leading-snug text-silver/80">
              Years of supplying industrial fasteners
            </span>
          </div>
        </Reveal>

        <div className="flex flex-col gap-8">
          <SectionHeading
            eyebrow="About Us"
            title="Small details. Massive responsibility."
          />
          <Reveal delay={100} className="flex flex-col gap-5 text-base leading-relaxed text-silver/80">
            <p>
              {siteConfig.businessName} was founded in {siteConfig.foundedYear} with one belief: a structure is only
              as strong as the smallest component holding it together. Today we supply engineers, contractors and
              manufacturers with the nuts, bolts and fixings their work depends on.
            </p>
            <p>
              Our quality commitment is simple. Every product is sourced from audited manufacturers, checked against
              its stated standard, and supported by documentation you can trust. When you need a specific length,
              grade or finish, our team is ready to help you specify it correctly.
            </p>
          </Reveal>

          <Reveal delay={200} className="glass flex gap-4 rounded-xl p-6">
            <BadgeCheck className="mt-0.5 h-7 w-7 shrink-0 text-fire" aria-hidden="true" />
            <div>
              <h3 className="font-display text-lg font-bold tracking-wide text-white uppercase">Our quality promise</h3>
              <p className="mt-1 text-sm leading-relaxed text-silver/75">
                Accurate specifications, traceable batches and clear documentation on every order. If a product does
                not meet the brief, we make it right.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-2 gap-4">
            {values.map(({ icon: Icon, title, text }, i) => (
              <Reveal key={title} delay={i * 90}>
                <div className="h-full rounded-xl border border-white/10 bg-ink/60 p-5 transition-colors duration-500 hover:border-fire/40">
                  <Icon className="h-6 w-6 text-fire" aria-hidden="true" />
                  <h4 className="mt-4 font-display text-lg font-bold tracking-wide text-white uppercase">{title}</h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-silver/70">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
