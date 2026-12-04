import { ALL_PRODUCTS, BEST_SELLERS, BEST_SELLER_TABS, type Product } from '../../data/storeData';
import { ProductCard } from '../ui/ProductCard';

interface BestSellersSectionProps {
  activeCategory: string;
  onSelectCategory: (cat: string) => void;
  wishlist: Set<string>;
  onToggleWishlist: (product: Product) => void;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

export function BestSellersSection({
  activeCategory,
  onSelectCategory,
  wishlist,
  onToggleWishlist,
  onQuickView,
  onAddToCart,
}: BestSellersSectionProps) {
  const filteredProducts =
    activeCategory === 'All'
      ? BEST_SELLERS
      : ALL_PRODUCTS.filter((p) => p.filterKey === activeCategory);

  const visibleProducts =
    filteredProducts.length > 0 ? filteredProducts : BEST_SELLERS;

  return (
    <section id="best-sellers" className="bg-white pt-16 pb-10 sm:pt-20">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
        {/* Header Row */}
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-[13px] font-medium text-[#4A4A4A]">Our Products</p>
            <h2 className="mt-1.5 text-[28px] font-bold leading-[1.2] tracking-[-0.02em] text-[#1B1B1B] sm:text-[34px]">
              Our <span className="text-[#B88E4A]">Best Sellers</span> Products
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onSelectCategory('All')}
            className="rounded-full bg-[#1C3E22] px-5 py-2.5 text-[13px] font-medium text-white transition-colors hover:bg-[#142E19]"
          >
            View All Products
          </button>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter best sellers by category"
          className="no-scrollbar mt-7 flex items-center gap-2.5 overflow-x-auto pb-2"
        >
          {BEST_SELLER_TABS.map((tab) => {
            const isActive = activeCategory === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelectCategory(tab)}
                className={`shrink-0 rounded-full px-4 py-1.5 text-[13px] font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-[#1C3E22] text-white shadow-xs'
                    : 'bg-transparent text-[#4F4F4F] hover:bg-[#F5F5F5] hover:text-[#1B1B1B]'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* Product Grid */}
        <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {visibleProducts.map((product, index) => (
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
    </section>
  );
}
