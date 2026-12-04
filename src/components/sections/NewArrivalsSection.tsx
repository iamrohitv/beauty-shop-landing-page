import { NEW_ARRIVALS, type Product } from '../../data/storeData';
import { ProductCard } from '../ui/ProductCard';

interface NewArrivalsSectionProps {
  wishlist: Set<string>;
  onToggleWishlist: (product: Product) => void;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onShopNow: () => void;
}

export function NewArrivalsSection({
  wishlist,
  onToggleWishlist,
  onQuickView,
  onAddToCart,
  onShopNow,
}: NewArrivalsSectionProps) {
  return (
    <section id="new-arrivals" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
        {/* Header Row */}
        <div className="flex flex-col items-start justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <p className="text-[13px] font-medium text-[#4A4A4A]">New Arrival</p>
            <h2 className="mt-1.5 text-[28px] font-bold leading-[1.2] tracking-[-0.02em] text-[#1B1B1B] sm:text-[34px]">
              <span className="text-[#B88E4A]">New Arrival</span> Products
            </h2>
          </div>

          <p className="max-w-[440px] text-[13px] leading-[1.6] text-[#666666]">
            Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium
            doloremque laudantium, totam rem aperiam,
          </p>
        </div>

        {/* Left Tall Promo Banner + 3x2 Product Grid */}
        <div className="mt-9 grid grid-cols-1 gap-6 lg:grid-cols-[0.95fr_2.85fr]">
          {/* Left Tall Vertical Promo Card */}
          <div
            data-reveal="fade-up"
            className="group relative min-h-[420px] overflow-hidden rounded-2xl bg-[#EAE4DC] lg:min-h-full"
          >
            <img
              src="/assets/images/new-arrival-promo.jpg"
              alt="Woman applying botanical facial serum in front of arched mirror"
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />

            {/* Inner subtle white border line */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-3 rounded-xl border border-white/60"
            />

            {/* Bottom Gradient & Offer Typography */}
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent p-6 text-center text-white">
              <div className="text-[28px] font-bold leading-tight">50% Off</div>
              <div className="mt-1 text-[11.5px] font-medium tracking-[0.06em] text-white/90">
                10 JAN - 20 JAN
              </div>
              <button
                type="button"
                onClick={onShopNow}
                className="mt-3 text-[12.5px] font-semibold tracking-[0.04em] text-white underline decoration-white/80 underline-offset-4 transition-colors hover:text-[#E5C687]"
              >
                SHOP NOW
              </button>
            </div>
          </div>

          {/* Right 3x2 Products Grid */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
            {NEW_ARRIVALS.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                isWishlisted={wishlist.has(product.id)}
                onToggleWishlist={onToggleWishlist}
                onQuickView={onQuickView}
                onAddToCart={onAddToCart}
                alwaysShowActions={index === 0}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
