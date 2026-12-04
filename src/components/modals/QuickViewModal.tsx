import { useEffect } from 'react';
import { Heart, ShoppingBag, Star, X } from 'lucide-react';
import type { Product } from '../../data/storeData';

interface QuickViewModalProps {
  product: Product | null;
  isWishlisted: boolean;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (product: Product) => void;
}

export function QuickViewModal({
  product,
  isWishlisted,
  onClose,
  onAddToCart,
  onToggleWishlist,
}: QuickViewModalProps) {
  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
    >
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />
      <div className="relative z-10 grid w-full max-w-2xl grid-cols-1 overflow-hidden rounded-3xl bg-white shadow-2xl sm:grid-cols-2">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product quick view"
          className="absolute right-3 top-3 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#1B1B1B] shadow-sm hover:bg-[#F5F5F5]"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="relative aspect-square bg-[#F5F5F5]">
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover"
          />
          <span className="absolute left-3 top-3 rounded-full bg-[#1C3E22] px-3 py-1 text-[11px] font-medium text-white">
            {product.discountBadge}
          </span>
        </div>

        <div className="flex flex-col justify-center p-6 sm:p-7">
          <div className="flex items-center justify-between text-[12px]">
            <span className="font-medium text-[#9A7234]">{product.category}</span>
            <span className="inline-flex items-center gap-1 font-semibold text-[#1B1B1B] tabular-nums">
              <Star className="h-3.5 w-3.5 fill-[#E5B842] text-[#E5B842]" aria-hidden="true" />
              {product.rating.toFixed(1)}
            </span>
          </div>

          <h2 className="mt-2 text-[22px] font-bold text-[#1B1B1B]">{product.name}</h2>

          <div className="mt-2 flex items-center gap-2.5 text-[18px] tabular-nums">
            <span className="font-bold text-[#1C3E22]">${product.price.toFixed(2)}</span>
            <span className="text-[15px] text-[#999999] line-through">
              ${product.oldPrice.toFixed(2)}
            </span>
          </div>

          <p className="mt-3 text-[13.5px] leading-[1.65] text-[#666666]">
            {product.description}
          </p>

          <div className="mt-6 flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                onAddToCart(product);
                onClose();
              }}
              className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#1C3E22] px-5 py-3 text-[13.5px] font-semibold text-white transition-colors hover:bg-[#142E19]"
            >
              <ShoppingBag className="h-4 w-4" />
              <span>Add to Bag</span>
            </button>

            <button
              type="button"
              onClick={() => onToggleWishlist(product)}
              aria-label={isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
              className={`flex h-11 w-11 items-center justify-center rounded-full border transition-colors ${
                isWishlisted
                  ? 'border-[#1C3E22] bg-[#1C3E22] text-white'
                  : 'border-[#E2E2E2] text-[#1B1B1B] hover:border-[#1C3E22]'
              }`}
            >
              <Heart className={`h-4 w-4 ${isWishlisted ? 'fill-current' : ''}`} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
