import { ArrowRight } from 'lucide-react';
import { CATEGORIES } from '../../data/storeData';
import { SectionHeading } from '../ui/SectionHeading';

interface CategorySectionProps {
  onSelectCategory: (filterKey: string) => void;
}

export function CategorySection({ onSelectCategory }: CategorySectionProps) {
  return (
    <section id="categories" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
        <SectionHeading
          eyebrow="Our Categories"
          titlePrefix="Shop By"
          titleHighlight="Category"
        />

        {/* 5 Circular Categories Row */}
        <div
          data-reveal-group
          className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5 lg:gap-8"
        >
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => onSelectCategory(cat.filterKey)}
              data-reveal-item
              className="group flex flex-col items-center text-center focus-visible:rounded-2xl"
            >
              <div className="h-36 w-36 overflow-hidden rounded-full bg-[#F5F5F5] ring-1 ring-black/5 transition-transform duration-300 group-hover:scale-[1.03] sm:h-44 sm:w-44">
                <img
                  src={cat.image}
                  alt={cat.name}
                  loading="lazy"
                  className="h-full w-full scale-[1.12] object-cover transition-transform duration-500 group-hover:scale-[1.16]"
                />
              </div>
              <span className="mt-4 text-[16px] font-semibold text-[#1B1B1B] transition-colors group-hover:text-[#1C3E22]">
                {cat.name}
              </span>
              <span className="mt-0.5 text-[12.5px] text-[#777777]">
                {cat.countText}
              </span>
            </button>
          ))}
        </div>

        {/* Two Side-by-Side Promo Cards */}
        <div
          data-reveal-group
          className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-2"
        >
          {/* Left Light Promo Card */}
          <article
            data-reveal-item
            className="group relative flex min-h-[290px] items-center overflow-hidden rounded-2xl bg-[#F5F5F5] p-6 sm:p-8"
          >
            <div className="relative z-10 max-w-[56%]">
              <span className="inline-block rounded-full bg-[#BA904D] px-3.5 py-1 text-[11.5px] font-medium text-white">
                Flat 25% Discount
              </span>
              <h3 className="mt-4 text-[26px] font-bold leading-[1.18] tracking-[-0.02em] text-[#1B1B1B] sm:text-[31px]">
                Special <span className="text-[#B88E4A]">Hair</span>
                <br />
                <span className="text-[#B88E4A]">Care</span> Deals
              </h3>
              <p className="mt-2.5 max-w-[230px] text-[13px] leading-[1.6] text-[#666666]">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit
              </p>
              <a
                href="#best-sellers"
                onClick={() => onSelectCategory('Hair Care')}
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#1C3E22] px-5 py-2.5 text-[13px] font-medium text-white transition-all duration-200 hover:bg-[#142E19]"
              >
                <span>Shop Now</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
              </a>
            </div>

            <img
              src="/assets/images/promo-hair.jpg"
              alt="Woman with glossy brunette hair beside tropical botanical leaf"
              loading="lazy"
              style={{ maskImage: 'linear-gradient(to right, transparent 0%, black 22%)' }}
              className="pointer-events-none absolute bottom-0 right-0 h-full w-[56%] object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </article>

          {/* Right Dark Green Promo Card */}
          <article
            data-reveal-item
            className="group relative flex min-h-[290px] items-center overflow-hidden rounded-2xl bg-[#1C3E22] p-6 text-white sm:p-8"
          >
            <div className="relative z-10 max-w-[56%]">
              <span className="inline-block rounded-full bg-white/15 px-3.5 py-1 text-[11.5px] font-medium text-white">
                Flat 20% Discount
              </span>
              <h3 className="mt-4 text-[26px] font-bold leading-[1.18] tracking-[-0.02em] text-white sm:text-[31px]">
                Save Big on
                <br />
                <span className="text-[#C79E59]">Skincare</span>
              </h3>
              <p className="mt-2.5 max-w-[230px] text-[13px] leading-[1.6] text-white/75">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit
              </p>
              <a
                href="#best-sellers"
                onClick={() => onSelectCategory('Skin Care')}
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-[13px] font-medium text-[#1C3E22] transition-all duration-200 hover:bg-[#F3F3F3]"
              >
                <span>Shop Now</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
              </a>
            </div>

            <img
              src="/assets/images/promo-skincare.jpg"
              alt="Woman applying hydrating facial sheet mask"
              loading="lazy"
              style={{ maskImage: 'linear-gradient(to right, transparent 0%, black 22%)' }}
              className="pointer-events-none absolute bottom-0 right-0 h-full w-[56%] object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </article>
        </div>
      </div>
    </section>
  );
}
