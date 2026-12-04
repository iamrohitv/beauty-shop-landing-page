import { ArrowRight, Truck, ShieldCheck } from 'lucide-react';
import { CircularSeal } from '../ui/CircularSeal';

interface HeroSectionProps {
  onShopNow: () => void;
}

function FourPointSparkle({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M12 0C13.2 6.8 17.2 10.8 24 12C17.2 13.2 13.2 17.2 12 24C10.8 17.2 6.8 13.2 0 12C6.8 10.8 10.8 6.8 12 0Z" />
    </svg>
  );
}

export function HeroSection({ onShopNow }: HeroSectionProps) {
  return (
    <section
      id="hero"
      className="hero-pattern-bg relative overflow-hidden pt-8 pb-0 sm:pt-12"
    >
      <div className="mx-auto grid max-w-[1240px] grid-cols-1 items-center gap-8 px-4 sm:px-6 lg:grid-cols-[1.08fr_0.92fr] lg:gap-6">
        {/* Left Content Column */}
        <div className="relative z-10 pb-8 lg:pb-16">
          {/* Pill Eyebrow */}
          <div
            data-hero-item
            className="inline-flex items-center gap-2.5 rounded-full bg-white py-1.5 pl-2 pr-4 shadow-[0_2px_12px_rgba(0,0,0,0.04)]"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#1C3E22] text-white">
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <rect x="8" y="9" width="8" height="10" rx="2" />
                <path d="M10.5 9V6h3v3M12 6V4" strokeLinecap="round" />
              </svg>
            </span>
            <span className="text-[12.5px] font-medium text-[#1B1B1B]">
              Glow with Confidence, Shop with Trust
            </span>
            <FourPointSparkle className="ml-1 h-3 w-3 text-[#B88E4A]" />
          </div>

          {/* Main Display H1 */}
          <h1
            data-hero-item
            className="mt-5 text-[38px] font-bold leading-[1.13] tracking-[-0.025em] text-[#1B1B1B] sm:text-[48px] lg:text-[52px]"
          >
            Your Ultimate{' '}
            <span className="text-[#B88E4A]">Beauty</span>
            <br />
            <span className="text-[#B88E4A]">&amp; Cosmetics Hub</span>
          </h1>

          {/* Description */}
          <p
            data-hero-item
            className="mt-4 max-w-[460px] text-[14.5px] leading-[1.65] text-[#666666]"
          >
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
            incididunt ut labore et dolore.
          </p>

          {/* CTA Row */}
          <div data-hero-item className="mt-7 flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={onShopNow}
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#1C3E22] px-6 py-3 text-[14px] font-medium text-white shadow-sm transition-all duration-200 hover:bg-[#142E19] active:scale-[0.98]"
            >
              <span>Shop Now</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>

            <a
              href="#best-sellers"
              className="text-[14px] font-medium text-[#1B1B1B] underline decoration-[#1B1B1B]/60 underline-offset-4 transition-colors hover:text-[#1C3E22]"
            >
              View All Products
            </a>
          </div>
        </div>

        {/* Right Portrait & Floating Elements */}
        <div className="relative flex items-end justify-center lg:justify-end">
          {/* Decorative background sparkles */}
          <FourPointSparkle className="pointer-events-none absolute left-4 top-12 h-3.5 w-3.5 text-[#1C3E22]" />
          <FourPointSparkle className="pointer-events-none absolute bottom-20 right-2 h-3 w-3 text-[#B88E4A]" />

          {/* Top-right rotating SHOP NOW seal */}
          <div className="absolute right-2 top-2 z-20 sm:right-6 sm:top-6">
            <CircularSeal size={84} onClick={onShopNow} />
          </div>

          {/* Portrait Container with soft radial edge blend into #F5F5F5 */}
          <div className="relative z-10 w-full max-w-[430px] overflow-hidden">
            <img
              src="/assets/images/hero-model.jpg"
              alt="Woman with glowing natural skin in a white towel wrap framed by botanical palm leaves"
              style={{
                maskImage: 'linear-gradient(to right, transparent 0%, black 14%, black 88%, transparent 100%), linear-gradient(to bottom, transparent 0%, black 12%, black 100%)',
                maskComposite: 'intersect',
                WebkitMaskComposite: 'source-in',
              }}
              className="mx-auto block h-[370px] w-full object-cover object-top sm:h-[420px]"
            />
          </div>

          {/* Floating Badge: Fast Delivery */}
          <div
            data-hero-float
            className="absolute bottom-24 left-0 z-20 inline-flex items-center gap-2.5 rounded-full bg-white py-1.5 pl-1.5 pr-4 shadow-[0_8px_24px_rgba(0,0,0,0.08)] sm:left-2"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#1C3E22] text-white">
              <Truck className="h-3.5 w-3.5" />
            </span>
            <span className="text-[12px] font-semibold text-[#1B1B1B]">
              Fast Delivery
            </span>
          </div>

          {/* Floating Badge: Secure Payment */}
          <div
            data-hero-float
            className="absolute bottom-7 right-0 z-20 inline-flex items-center gap-2.5 rounded-full bg-white py-1.5 pl-1.5 pr-4 shadow-[0_8px_24px_rgba(0,0,0,0.08)] sm:right-2"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#1C3E22] text-white">
              <ShieldCheck className="h-3.5 w-3.5" />
            </span>
            <span className="text-[12px] font-semibold text-[#1B1B1B]">
              Secure Payment
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
