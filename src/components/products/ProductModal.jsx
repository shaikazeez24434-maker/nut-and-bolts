import { useEffect, useRef } from 'react';
import { ArrowRight, X } from 'lucide-react';
import Button from '../common/Button.jsx';
import { categories, getProductImage } from '../../data/products.js';
import { formatPrice } from '../../utils/format.js';
import { siteConfig } from '../../config/site.js';

/** Product details dialog with keyboard close and focus on the close button. */
export default function ProductModal({ product, onClose, onEnquire }) {
  const closeRef = useRef(null);

  useEffect(() => {
    if (!product) return undefined;
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [product, onClose]);

  if (!product) return null;

  const categoryName = categories.find((c) => c.id === product.category)?.name ?? '';

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center sm:items-center sm:p-6" role="presentation">
      <div className="absolute inset-0 bg-ink/80 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-modal-title"
        className="relative flex max-h-[92vh] w-full flex-col overflow-hidden rounded-t-2xl border border-white/10 bg-charcoal shadow-2xl sm:max-w-4xl sm:flex-row sm:rounded-2xl"
      >
        <div className="relative aspect-[4/3] w-full shrink-0 bg-ink sm:aspect-auto sm:w-[42%]">
          <img src={getProductImage(product)} alt={product.name} className="h-full w-full object-cover" />
        </div>

        <div className="flex flex-1 flex-col gap-5 overflow-y-auto p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <span className="font-display text-xs font-semibold tracking-[0.22em] text-fire uppercase">
                {categoryName}
              </span>
              <h2 id="product-modal-title" className="mt-1 font-display text-3xl leading-tight font-extrabold text-white uppercase">
                {product.name}
              </h2>
            </div>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close product details"
              className="glass flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white transition-colors hover:border-fire hover:text-fire"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <p className="text-sm leading-relaxed text-silver/80">{product.summary}</p>

          {product.price != null && (
            <div className="rounded-lg border border-fire/30 bg-fire/5 p-4">
              <p className="flex items-baseline gap-2">
                <span className="text-xs font-semibold tracking-[0.16em] text-silver/60 uppercase">From</span>
                <span className="font-display text-3xl font-extrabold text-fire">{formatPrice(product.price)}</span>
                <span className="text-sm text-silver/60">per piece</span>
              </p>
              <p className="mt-1 text-xs text-silver/55">{siteConfig.priceNote}</p>
            </div>
          )}

          <table className="w-full border-collapse text-sm">
            <caption className="mb-2 text-left font-display text-sm font-semibold tracking-[0.18em] text-silver/60 uppercase">
              Specifications
            </caption>
            <tbody>
              {product.specs.map(([label, value]) => (
                <tr key={label} className="border-b border-white/10">
                  <th scope="row" className="py-2.5 pr-4 text-left font-medium text-silver/60">{label}</th>
                  <td className="py-2.5 text-white">{value}</td>
                </tr>
              ))}
              <tr>
                <th scope="row" className="py-2.5 pr-4 text-left font-medium text-silver/60">Standards</th>
                <td className="py-2.5 text-white">{product.standards}</td>
              </tr>
            </tbody>
          </table>

          <div className="mt-auto flex flex-col gap-3 pt-2 sm:flex-row">
            <Button onClick={() => onEnquire(product)} iconRight={ArrowRight} className="flex-1">
              Enquire About This
            </Button>
            <Button variant="outline" onClick={onClose} className="flex-1">
              Close
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
