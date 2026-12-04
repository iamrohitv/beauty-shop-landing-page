import { CircularSeal } from '../ui/CircularSeal';

interface AboutSectionProps {
  onShopNow: () => void;
}

export function AboutSection({ onShopNow }: AboutSectionProps) {
  return (
    <section id="about-us" className="bg-[#F5F5F5] py-16 sm:py-20">
      <div className="mx-auto grid max-w-[1240px] grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-14">
        {/* Left Asymmetric 2x2 Photo Collage */}
        <div data-reveal="fade-up" className="relative mx-auto w-full max-w-[520px] p-3">
          {/* Top-left dark green decorative curved frame accent */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-0 h-[52%] w-[48%] rounded-tl-[64px] border-l-[10px] border-t-[10px] border-[#1C3E22]"
          />

          {/* Bottom-right gold decorative curved frame accent */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 right-0 h-[44%] w-[44%] rounded-br-[64px] border-b-[10px] border-r-[10px] border-[#B88E4A]"
          />

          {/* Bottom-left sparkles */}
          <svg
            viewBox="0 0 60 60"
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-2 -left-2 z-20 h-14 w-14"
          >
            <path
              d="M36 6C38.5 21 44 26.5 58 29C44 31.5 38.5 37 36 52C33.5 37 28 31.5 14 29C28 26.5 33.5 21 36 6Z"
              fill="#1C3E22"
            />
            <path
              d="M12 34C13.2 40.5 16 43.3 22 44.5C16 45.7 13.2 48.5 12 55C10.8 48.5 8 45.7 2 44.5C8 43.3 10.8 40.5 12 34Z"
              fill="#B88E4A"
            />
          </svg>

          {/* 2x2 Grid */}
          <div className="relative z-10 grid grid-cols-12 gap-3.5">
            <div className="col-span-7 overflow-hidden rounded-tl-[56px] rounded-tr-2xl rounded-bl-2xl rounded-br-2xl bg-white shadow-xs">
              <img
                src="/assets/images/about-1.jpg"
                alt="Woman in white towel applying botanical facial serum"
                loading="lazy"
                className="h-[195px] w-full object-cover sm:h-[215px]"
              />
            </div>

            <div className="col-span-5 overflow-hidden rounded-2xl bg-white shadow-xs">
              <img
                src="/assets/images/about-2.jpg"
                alt="Woman enjoying daily skincare morning routine"
                loading="lazy"
                className="h-[195px] w-full object-cover sm:h-[215px]"
              />
            </div>

            <div className="col-span-5 overflow-hidden rounded-2xl bg-white shadow-xs">
              <img
                src="/assets/images/about-3.jpg"
                alt="Smiling woman holding gold-capped moisturizer jar"
                loading="lazy"
                className="h-[175px] w-full object-cover sm:h-[195px]"
              />
            </div>

            <div className="col-span-7 overflow-hidden rounded-tl-2xl rounded-tr-2xl rounded-bl-2xl rounded-br-[56px] bg-white shadow-xs">
              <img
                src="/assets/images/about-4.jpg"
                alt="Woman hydrating skin beside sunlit bathroom mirror"
                loading="lazy"
                className="h-[175px] w-full object-cover sm:h-[195px]"
              />
            </div>
          </div>

          {/* Center overlapping circular seal */}
          <div className="absolute left-[46%] top-[52%] z-20 -translate-x-1/2 -translate-y-1/2">
            <div className="rounded-full bg-white p-1 shadow-md">
              <CircularSeal size={78} onClick={onShopNow} />
            </div>
          </div>
        </div>

        {/* Right Copy & Stats Column */}
        <div data-reveal="fade-up">
          <p className="text-[13px] font-medium text-[#4A4A4A]">About Us</p>
          <h2 className="mt-1.5 text-[30px] font-bold leading-[1.2] tracking-[-0.02em] text-[#1B1B1B] sm:text-[36px]">
            Your Journey to
            <br />
            <span className="text-[#B88E4A]">Effortless Elegance</span>
          </h2>
          <p className="mt-4 max-w-[490px] text-[14.5px] leading-[1.65] text-[#666666]">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
            incididunt ut labore et dolore magna aliqua.
          </p>

          {/* Dark Green Stats Bar */}
          <div className="mt-7 grid grid-cols-3 divide-x divide-white/15 rounded-2xl bg-[#1C3E22] px-4 py-5 text-white sm:px-7">
            <div className="pr-3">
              <div className="text-[24px] font-bold leading-none text-[#C79E59] tabular-nums sm:text-[28px]">
                24+
              </div>
              <div className="mt-1.5 text-[12px] text-white/85">Categories</div>
            </div>
            <div className="px-3 sm:px-5">
              <div className="text-[24px] font-bold leading-none text-[#C79E59] tabular-nums sm:text-[28px]">
                2500+
              </div>
              <div className="mt-1.5 text-[12px] text-white/85">Products</div>
            </div>
            <div className="pl-3 sm:pl-5">
              <div className="text-[24px] font-bold leading-none text-[#C79E59] tabular-nums sm:text-[28px]">
                99%
              </div>
              <div className="mt-1.5 text-[12px] text-white/85">Satisfied Customer</div>
            </div>
          </div>

          {/* Founder Script Signature */}
          <div
            className="mt-6 text-[32px] leading-none text-[#1B1B1B]"
            style={{ fontFamily: 'var(--font-script)' }}
          >
            Jenny Alexander
          </div>
        </div>
      </div>
    </section>
  );
}
