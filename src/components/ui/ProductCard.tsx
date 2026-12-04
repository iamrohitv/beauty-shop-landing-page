import { Heart, Maximize2, ShoppingBag, Star } from 'lucide-react';
import type { Product } from '../../data/storeData';
import { useCountdown } from '../../hooks/useCountdown';

interface ProductCardProps {
  product: Product;
  isWishlisted: boolean;
  onToggleWishlist: (product: Product) => void;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  alwaysShowActions?: boolean;
}

export function ProductCard({
  product,
  isWishlisted,
  onToggleWishlist,
  onQuickView,
  onAddToCart,
  alwaysShowActions = false,
}: ProductCardProps) {
  const timer = useCountdown(5, 12, 30, 25);

  return (
    <article className="group flex flex-col">
      {/* Image Card Container */}
      <div className="relative aspect-[1/1.05] w-full overflow-hidden rounded-2xl bg-[#F3F0EA]">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />

        {/* Top-left discount badge */}
        <span className="absolute left-3 top-3 rounded-full bg-[#1C3E22] px-3 py-1 text-[11px] font-medium text-white shadow-xs">
          {product.discountBadge}
        </span>

        {/* Top-right floating action buttons */}
        <div
          className={`absolute right-3 top-3 flex flex-col gap-2 transition-all duration-200 ${
            alwaysShowActions
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 focus-within:opacity-100 focus-within:translate-y-0'
          }`}
        >
          <button
            type="button"
            onClick={() => onToggleWishlist(product)}
            aria-label={
              isWishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`
            }
            aria-pressed={isWishlisted}
            className={`flex h-8 w-8 items-center justify-center rounded-full shadow-sm transition-colors duration-200 ${
              isWishlisted
                ? 'bg-[#1C3E22] text-white'
                : 'bg-white text-[#1B1B1B] hover:bg-[#1C3E22] hover:text-white'
            }`}
          >
            <Heart className={`h-3.5 w-3.5 ${isWishlisted ? 'fill-current' : ''}`} />
          </button>

          <button
            type="button"
            onClick={() => onQuickView(product)}
            aria-label={`Quick view ${product.name}`}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#1B1B1B] shadow-sm transition-colors duration-200 hover:bg-[#1C3E22] hover:text-white"
          >
            <Maximize2 className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={() => onAddToCart(product)}
            aria-label={`Add ${product.name} to bag`}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#1B1B1B] shadow-sm transition-colors duration-200 hover:bg-[#1C3E22] hover:text-white"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Bottom dark green countdown bar on featured product card */}
        {product.hasCountdown && (
          <div className="absolute inset-x-3 bottom-3 rounded-xl bg-[#1C3E22]/95 px-2.5 py-2 text-white backdrop-blur-xs">
            <div className="grid grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] items-center text-center tabular-nums">
              <div>
                <div className="text-[13px] font-semibold leading-none">{timer.days}</div>
                <div className="mt-0.5 text-[9px] text-white/75">Days</div>
              </div>
              <span className="text-xs font-semibold text-white/70">:</span>
              <div>
                <div className="text-[13px] font-semibold leading-none">{timer.hours}</div>
                <div className="mt-0.5 text-[9px] text-white/75">Hours</div>
              </div>
              <span className="text-xs font-semibold text-white/70">:</span>
              <div>
                <div className="text-[13px] font-semibold leading-none">{timer.minutes}</div>
                <div className="mt-0.5 text-[9px] text-white/75">Mins</div>
              </div>
              <span className="text-xs font-semibold text-white/70">:</span>
              <div>
                <div className="text-[13px] font-semibold leading-none">{timer.seconds}</div>
                <div className="mt-0.5 text-[9px] text-white/75">Sec</div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Product Meta */}
      <div className="mt-3 flex items-center justify-between text-[12px]">
        <span className="text-[#777777]">{product.category}</span>
        <span className="inline-flex items-center gap-1 font-medium text-[#1B1B1B] tabular-nums">
          <Star className="h-3.5 w-3.5 fill-[#E5B842] text-[#E5B842]" aria-hidden="true" />
          {product.rating.toFixed(1)}
        </span>
      </div>

      <h3 className="mt-1 text-[15px] font-semibold text-[#1B1B1B] transition-colors group-hover:text-[#1C3E22]">
        <button
          type="button"
          onClick={() => onQuickView(product)}
          className="text-left focus-visible:underline"
        >
          {product.name}
        </button>
      </h3>

      <div className="mt-1 flex items-center gap-2 text-[14px] tabular-nums">
        <span className="font-semibold text-[#1B1B1B]">
          ${product.price.toFixed(2)}
        </span>
        <span className="text-[#999999] line-through">
          ${product.oldPrice.toFixed(2)}
        </span>
      </div>
    </article>
  );
}
