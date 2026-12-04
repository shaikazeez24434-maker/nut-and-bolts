import { BadgeCheck, Headset, Layers, Truck } from 'lucide-react';
import Reveal from '../common/Reveal.jsx';
import SectionHeading from '../common/SectionHeading.jsx';

const reasons = [
  {
    icon: BadgeCheck,
    title: 'Product Quality',
    text: 'Consistent dimensions, verified grades and clean finishes. Every batch is inspected before it leaves our warehouse.',
  },
  {
    icon: Truck,
    title: 'Reliable Supply',
    text: 'Deep stock on core sizes, planned replenishment and dependable lead times so your production never waits.',
  },
  {
    icon: Headset,
    title: 'Customer Support',
    text: 'A real technical team that answers quickly, helps you choose the right part and handles issues without the runaround.',
  },
  {
    icon: Layers,
    title: 'Wide Product Selection',
    text: 'From standard DIN and ISO parts to stainless, structural and custom-length items, one supplier covers the lot.',
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Why Choose Us"
          title="Four reasons engineers keep coming back."
          intro="We earn repeat orders the same way we make our fasteners: carefully, consistently and without shortcuts."
        />

        <div className="mt-16 grid gap-6 sm:grid-cols-2">
          {reasons.map(({ icon: Icon, title, text }, i) => (
            <Reveal key={title} delay={i * 100} className="h-full">
              <div className="group relative h-full overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-charcoal to-ink p-8 transition-all duration-500 hover:border-fire/50 sm:p-10">
                <span className="absolute -right-6 -bottom-10 font-display text-[9rem] leading-none font-extrabold text-white/[0.03] transition-colors duration-500 group-hover:text-fire/[0.07]">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="relative flex h-16 w-16 items-center justify-center rounded-xl border border-fire/30 bg-fire/10 transition-transform duration-500 group-hover:scale-110">
                  <Icon className="h-8 w-8 text-fire" aria-hidden="true" />
                </span>
                <h3 className="relative mt-8 font-display text-3xl font-bold tracking-wide text-white uppercase">{title}</h3>
                <p className="relative mt-4 max-w-md leading-relaxed text-silver/75">{text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
