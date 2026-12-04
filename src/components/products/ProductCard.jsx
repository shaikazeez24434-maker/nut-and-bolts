import { ArrowRight, Eye } from 'lucide-react';
import Button from '../common/Button.jsx';
import { categories, getProductImage } from '../../data/products.js';
import { formatPrice } from '../../utils/format.js';
import { siteConfig } from '../../config/site.js';

export default function ProductCard({ product, onViewDetails, onEnquire }) {
  const categoryName = categories.find((c) => c.id === product.category)?.name ?? '';
  const image = getProductImage(product);

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-white/10 bg-charcoal/60 transition-all duration-500 hover:-translate-y-1.5 hover:border-fire/50 hover:shadow-[0_30px_60px_-30px_rgba(255,106,19,0.4)]">
      {/* Product photo */}
      <button
        type="button"
        onClick={() => onViewDetails(product)}
        aria-label={`View details for ${product.name}`}
        className="relative aspect-[4/3] w-full overflow-hidden bg-ink"
      >
        <img
          src={image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
        <span className="glass absolute top-4 left-4 rounded-full px-3 py-1 font-display text-xs font-semibold tracking-[0.18em] text-fire uppercase">
          {categoryName}
        </span>
      </button>

      <div className="flex flex-1 flex-col gap-4 p-6">
        <div>
          <h3 className="font-display text-2xl leading-tight font-bold tracking-wide text-white uppercase">
            {product.name}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-silver/70">{product.summary}</p>
          {product.price != null && (
            <p className="mt-3 flex items-baseline gap-2">
              <span className="text-xs font-semibold tracking-[0.16em] text-silver/50 uppercase">From</span>
              <span className="font-display text-2xl font-extrabold text-fire">{formatPrice(product.price)}</span>
              <span className="text-sm text-silver/60">per piece</span>
            </p>
          )}
        </div>

        <dl className="grid grid-cols-2 gap-x-4 gap-y-3 border-y border-white/10 py-4 text-sm">
          {product.specs.slice(0, 4).map(([label, value]) => (
            <div key={label} className="min-w-0">
              <dt className="text-[0.68rem] font-semibold tracking-[0.16em] text-silver/50 uppercase">{label}</dt>
              <dd className="mt-0.5 truncate text-silver">{value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-auto grid grid-cols-2 gap-3">
          <Button variant="outline" icon={Eye} onClick={() => onViewDetails(product)} className="!px-3 !py-3 text-sm">
            View Details
          </Button>
          <Button onClick={() => onEnquire(product)} iconRight={ArrowRight} className="!px-3 !py-3 text-sm">
            Enquire
          </Button>
        </div>
      </div>
    </article>
  );
}
