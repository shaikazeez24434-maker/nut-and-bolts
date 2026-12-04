import { ArrowRight, Cog, Disc, Hexagon, Package, Ruler, Wrench } from 'lucide-react';
import Reveal from '../common/Reveal.jsx';
import SectionHeading from '../common/SectionHeading.jsx';
import { categories, products } from '../../data/products.js';

const iconMap = { Hexagon, Wrench, Cog, Disc, Ruler, Package };

export default function Categories({ onSelectCategory }) {
  return (
    <section id="categories" className="relative bg-charcoal/30 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Product Categories"
          title="Everything you need to fix, fasten and finish."
          intro="Six core ranges covering the full spectrum of mechanical fixings. Select a category to browse its products."
        />

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat, i) => {
            const Icon = iconMap[cat.icon] ?? Package;
            const count = products.filter((p) => p.category === cat.id).length;
            return (
              <Reveal key={cat.id} delay={i * 80} className="h-full">
                <button
                  type="button"
                  onClick={() => onSelectCategory(cat.id)}
                  className="group relative flex h-full w-full flex-col overflow-hidden rounded-xl border border-white/10 bg-gradient-to-b from-steel/60 to-ink p-7 text-left transition-all duration-500 hover:-translate-y-1.5 hover:border-fire/60 hover:shadow-[0_30px_60px_-30px_rgba(255,106,19,0.45)]"
                >
                  <div className="absolute -top-16 -right-16 h-40 w-40 rounded-full bg-fire/0 blur-2xl transition-all duration-500 group-hover:bg-fire/20" />
                  <div className="flex items-start justify-between">
                    <span className="flex h-14 w-14 items-center justify-center rounded-lg border border-silver/15 bg-ink/70 transition-colors duration-500 group-hover:border-fire/50">
                      <Icon className="h-7 w-7 text-silver transition-colors duration-500 group-hover:text-fire" aria-hidden="true" />
                    </span>
                    <span className="font-display text-sm font-semibold tracking-widest text-silver/50">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="mt-8 font-display text-2xl font-bold tracking-wide text-white uppercase">{cat.name}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-silver/70">{cat.description}</p>
                  <div className="mt-7 flex items-center justify-between border-t border-white/10 pt-5 text-sm">
                    <span className="text-silver/60">{count} products</span>
                    <span className="flex items-center gap-2 font-display font-semibold tracking-wider text-fire uppercase">
                      Browse
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                    </span>
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
