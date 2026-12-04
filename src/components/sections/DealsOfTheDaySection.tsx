import { ArrowRight, Heart, Maximize2, ShoppingBag, Star } from 'lucide-react';
import { DEALS_OF_THE_DAY, type Product } from '../../data/storeData';
import { SectionHeading } from '../ui/SectionHeading';

interface DealsOfTheDaySectionProps {
  wishlist: Set<string>;
  onToggleWishlist: (product: Product) => void;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onShopWeekly: () => void;
}

export function DealsOfTheDaySection({
  wishlist,
  onToggleWishlist,
  onQuickView,
  onAddToCart,
  onShopWeekly,
}: DealsOfTheDaySectionProps) {
  return (
    <section id="deals-of-the-day" className="bg-[#F5F5F5] py-16 sm:py-20">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
        <SectionHeading
          eyebrow="Today's Offers"
          titleHighlight="Deals"
          titleSuffix="of the Day"
        />

        {/* Two Horizontal Split Deal Cards */}
        <div
          data-reveal-group
          className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2"
        >
          {DEALS_OF_THE_DAY.map((product, index) => {
            const isWishlisted = wishlist.has(product.id);
            return (
              <article
                key={product.id}
                data-reveal-item
                className="group grid grid-cols-1 overflow-hidden rounded-2xl bg-white p-3.5 shadow-[0_2px_14px_rgba(0,0,0,0.03)] sm:grid-cols-[0.95fr_1.05fr] sm:gap-5"
              >
                {/* Product Photo */}
                <div className="relative aspect-[4/3.6] overflow-hidden rounded-xl bg-[#F3F0EA] sm:aspect-auto sm:h-full">
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />

                  <span className="absolute left-2.5 top-2.5 rounded-full bg-[#1C3E22] px-3 py-1 text-[11px] font-medium text-white">
                    {product.discountBadge}
                  </span>

                  <div
                    className={`absolute right-2.5 top-2.5 flex flex-col gap-1.5 transition-opacity duration-200 ${
                      index === 0
                        ? 'opacity-100'
                        : 'opacity-0 group-hover:opacity-100 focus-within:opacity-100'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => onToggleWishlist(product)}
                      aria-label={
                        isWishlisted
                          ? `Remove ${product.name} from wishlist`
                          : `Save ${product.name} to wishlist`
                      }
                      aria-pressed={isWishlisted}
                      className={`flex h-7 w-7 items-center justify-center rounded-full shadow-xs transition-colors ${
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
                      className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#1B1B1B] shadow-xs transition-colors hover:bg-[#1C3E22] hover:text-white"
                    >
                      <Maximize2 className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onAddToCart(product)}
                      aria-label={`Add ${product.name} to bag`}
                      className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#1B1B1B] shadow-xs transition-colors hover:bg-[#1C3E22] hover:text-white"
                    >
                      <ShoppingBag className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                {/* Right Details */}
                <div className="flex flex-col justify-center py-3 pr-2 sm:py-4">
                  <div className="flex items-center justify-between text-[12px]">
                    <span className="text-[#777777]">{product.category}</span>
                    <span className="inline-flex items-center gap-1 font-medium text-[#1B1B1B] tabular-nums">
                      <Star className="h-3.5 w-3.5 fill-[#E5B842] text-[#E5B842]" aria-hidden="true" />
                      {product.rating.toFixed(1)}
                    </span>
                  </div>

                  <h3 className="mt-1.5 text-[18px] font-bold text-[#1B1B1B]">
                    <button
                      type="button"
                      onClick={() => onQuickView(product)}
                      className="text-left hover:text-[#1C3E22]"
                    >
                      {product.name}
                    </button>
                  </h3>

                  <div className="mt-1.5 flex items-center gap-2 text-[15px] tabular-nums">
                    <span className="font-semibold text-[#1B1B1B]">
                      ${product.price.toFixed(2)}
                    </span>
                    <span className="text-[#999999] line-through">
                      ${product.oldPrice.toFixed(2)}
                    </span>
                  </div>

                  <p className="mt-3 text-[12.5px] leading-[1.6] text-[#666666]">
                    {product.description}
                  </p>

                  <button
                    type="button"
                    onClick={() => onAddToCart(product)}
                    className="mt-4 inline-flex w-fit items-center gap-1.5 text-[13px] font-semibold text-[#1B1B1B] transition-colors hover:text-[#1C3E22]"
                  >
                    <span>Shop Now</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Full-Width Weekly Deals Dark Green Banner */}
        <div
          data-reveal="fade-up"
          className="relative mt-8 overflow-hidden rounded-2xl bg-[#1C3E22] px-6 py-9 text-white sm:px-10 sm:py-11"
        >
          <div className="relative z-10 max-w-[540px]">
            <p className="text-[13px] font-medium text-white/85">Weekly Deals</p>
            <h3 className="mt-2 text-[28px] font-bold leading-[1.18] tracking-[-0.02em] sm:text-[36px]">
              Amazing Savings:{' '}
              <span className="text-[#C79E59]">
                Weekly
                <br />
                Beauty Must-Haves
              </span>
            </h3>
            <p className="mt-3 max-w-[420px] text-[13px] leading-[1.6] text-white/75">
              Sed ut perspiciatis unde omnis iste natus error sit voluptatem
            </p>
            <button
              type="button"
              onClick={onShopWeekly}
              className="group mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-[13.5px] font-semibold text-[#1C3E22] transition-all duration-200 hover:bg-[#F5F5F5]"
            >
              <span>Shop Now</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
          </div>

          <img
            src="/assets/images/weekly-banner.jpg"
            alt="Two smiling women glowing with natural skincare framed by palm fronds"
            loading="lazy"
            style={{ maskImage: 'linear-gradient(to right, transparent 0%, black 18%)' }}
            className="pointer-events-none mt-6 h-[240px] w-full rounded-xl object-cover object-top lg:mt-0 lg:absolute lg:bottom-0 lg:right-0 lg:h-full lg:w-[52%] lg:rounded-none"
          />
        </div>
      </div>
    </section>
  );
}
