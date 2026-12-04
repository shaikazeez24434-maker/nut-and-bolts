import { useMemo, useState } from 'react';
import { Search, X, PackageSearch } from 'lucide-react';
import Reveal from '../common/Reveal.jsx';
import SectionHeading from '../common/SectionHeading.jsx';
import ProductCard from '../products/ProductCard.jsx';
import { categories, products } from '../../data/products.js';

const ALL = 'all';

/**
 * Product catalogue with free-text search and category filtering.
 * `activeCategory` is lifted to App so the category cards can drive it too.
 */
export default function ProductCatalogue({ activeCategory, onCategoryChange, onViewDetails, onEnquire }) {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      if (activeCategory !== ALL && p.category !== activeCategory) return false;
      if (!q) return true;
      const categoryName = categories.find((c) => c.id === p.category)?.name ?? '';
      const haystack = [
        p.name,
        p.summary,
        p.standards,
        categoryName,
        ...p.specs.flat(),
      ]
        .join(' ')
        .toLowerCase();
      return q.split(/\s+/).every((term) => haystack.includes(term));
    });
  }, [query, activeCategory]);

  const clearFilters = () => {
    setQuery('');
    onCategoryChange(ALL);
  };

  const filterChips = [{ id: ALL, name: 'All Products' }, ...categories];

  return (
    <section id="products" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Product Catalogue"
            title="Precision stock, ready to specify."
            intro="Search by name, size, grade or standard, or filter by category. Enquire on any product and we will confirm availability and lead times."
          />
        </div>

        {/* Controls */}
        <Reveal className="mt-14 flex flex-col gap-6 rounded-xl border border-white/10 bg-charcoal/50 p-5 sm:p-6">
          <div className="relative">
            <label htmlFor="product-search" className="sr-only">
              Search products
            </label>
            <Search className="pointer-events-none absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-silver/50" aria-hidden="true" />
            <input
              id="product-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name, size, grade or standard (e.g. M8, DIN 934, zinc)"
              className="w-full rounded-lg border border-white/10 bg-ink/70 py-4 pr-12 pl-12 text-white placeholder:text-silver/40 transition-colors focus:border-fire focus:ring-2 focus:ring-fire/30 focus:outline-none [&::-webkit-search-cancel-button]:hidden"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute top-1/2 right-3 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-md text-silver/60 hover:text-fire"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2.5">
            {filterChips.map((chip) => {
              const active = activeCategory === chip.id;
              return (
                <button
                  key={chip.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onCategoryChange(chip.id)}
                  className={`rounded-full border px-4 py-2 font-display text-sm font-semibold tracking-wider uppercase transition-all duration-300 ${
                    active
                      ? 'border-fire bg-fire text-ink shadow-[0_8px_24px_-8px_rgba(255,106,19,0.7)]'
                      : 'border-white/15 text-silver/80 hover:border-fire/60 hover:text-white'
                  }`}
                >
                  {chip.name}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-silver/60">
            <p aria-live="polite">
              Showing <span className="font-semibold text-white">{filtered.length}</span> of {products.length} products
            </p>
            {(query || activeCategory !== ALL) && (
              <button type="button" onClick={clearFilters} className="font-semibold text-fire hover:text-white">
                Reset search &amp; filters
              </button>
            )}
          </div>
        </Reveal>

        {/* Results */}
        {filtered.length > 0 ? (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {filtered.map((product, i) => (
              <Reveal key={product.id} delay={(i % 3) * 80} className="h-full">
                <ProductCard product={product} onViewDetails={onViewDetails} onEnquire={onEnquire} />
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="mt-10 flex flex-col items-center gap-4 rounded-xl border border-dashed border-white/15 px-6 py-20 text-center">
            <PackageSearch className="h-12 w-12 text-fire" aria-hidden="true" />
            <h3 className="font-display text-2xl font-bold text-white uppercase">No products match your search</h3>
            <p className="max-w-md text-silver/70">
              Try a different size, grade or term, or enquire directly and we will source the part for you.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="mt-2 font-display font-bold tracking-wider text-fire uppercase hover:text-white"
            >
              Clear all filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
