import { ArrowRight } from 'lucide-react';
import { useCountdown } from '../../hooks/useCountdown';

interface SummerDealsSectionProps {
  onShopNow: () => void;
}

export function SummerDealsSection({ onShopNow }: SummerDealsSectionProps) {
  const timer = useCountdown(4, 14, 48, 18);

  return (
    <section id="summer-deals" className="bg-white pt-8 pb-16 sm:pb-20">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-[1fr_2fr_1fr]">
          {/* Left Vertical Portrait Card */}
          <div
            data-reveal="fade-up"
            className="relative hidden overflow-hidden rounded-2xl md:block"
          >
            <img
              src="/assets/images/summer-left.jpg"
              alt="Smiling woman enjoying radiant glowing skin after spa ritual"
              loading="lazy"
              className="h-[340px] w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
            />
            {/* Inner thin white border frame matching video */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-2.5 rounded-xl border border-white/60"
            />
          </div>

          {/* Center Countdown Promo Card */}
          <div
            data-reveal="fade-up"
            className="relative flex min-h-[340px] flex-col items-center justify-center overflow-hidden rounded-2xl bg-[#F5F5F5] px-6 py-10 text-center"
          >
            {/* Top-left botanical palm frond SVG */}
            <svg
              viewBox="0 0 180 150"
              aria-hidden="true"
              className="pointer-events-none absolute -left-4 -top-4 h-32 w-40 text-[#1C3E22]"
            >
              <g fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round">
                <path d="M-10,5 C40,22 92,48 145,86" />
                <path d="M12,15 C18,45 14,76 4,104" />
                <path d="M32,23 C44,54 44,86 34,116" />
                <path d="M52,32 C68,62 72,92 64,122" />
                <path d="M72,42 C92,68 98,96 92,126" />
                <path d="M92,53 C114,76 122,98 118,124" />
                <path d="M24,18 C54,8 84,4 112,6" />
                <path d="M46,28 C78,20 108,18 134,24" />
                <path d="M68,40 C98,34 128,36 150,44" />
                <path d="M90,52 C118,50 144,54 166,64" />
              </g>
            </svg>

            {/* Bottom-right botanical palm frond SVG */}
            <svg
              viewBox="0 0 180 150"
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-4 -right-4 h-32 w-40 rotate-180 text-[#1C3E22]"
            >
              <g fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round">
                <path d="M-10,5 C40,22 92,48 145,86" />
                <path d="M12,15 C18,45 14,76 4,104" />
                <path d="M32,23 C44,54 44,86 34,116" />
                <path d="M52,32 C68,62 72,92 64,122" />
                <path d="M72,42 C92,68 98,96 92,126" />
                <path d="M92,53 C114,76 122,98 118,124" />
                <path d="M24,18 C54,8 84,4 112,6" />
                <path d="M46,28 C78,20 108,18 134,24" />
                <path d="M68,40 C98,34 128,36 150,44" />
                <path d="M90,52 C118,50 144,54 166,64" />
              </g>
            </svg>

            <div className="relative z-10">
              <p className="text-[13px] font-medium text-[#4A4A4A]">Special Savings</p>
              <h2 className="mt-1.5 text-[28px] font-bold leading-[1.2] tracking-[-0.02em] text-[#1B1B1B] sm:text-[34px]">
                Summer <span className="text-[#B88E4A]">Glow Deals</span>
              </h2>
              <p className="mt-2 text-[14px] text-[#4A4A4A]">
                Get 50% off - Limited Time Offer!
              </p>

              {/* Countdown Digits */}
              <div className="mt-6 flex items-center justify-center gap-3 tabular-nums sm:gap-5">
                <div>
                  <div className="text-[28px] font-bold leading-none text-[#1B1B1B] sm:text-[32px]">
                    {timer.days}
                  </div>
                  <div className="mt-1.5 text-[11.5px] text-[#666666]">Days</div>
                </div>
                <span className="pb-4 text-[22px] font-semibold text-[#1B1B1B]">:</span>
                <div>
                  <div className="text-[28px] font-bold leading-none text-[#1B1B1B] sm:text-[32px]">
                    {timer.hours}
                  </div>
                  <div className="mt-1.5 text-[11.5px] text-[#666666]">Hours</div>
                </div>
                <span className="pb-4 text-[22px] font-semibold text-[#1B1B1B]">:</span>
                <div>
                  <div className="text-[28px] font-bold leading-none text-[#1B1B1B] sm:text-[32px]">
                    {timer.minutes}
                  </div>
                  <div className="mt-1.5 text-[11.5px] text-[#666666]">Minutes</div>
                </div>
                <span className="pb-4 text-[22px] font-semibold text-[#1B1B1B]">:</span>
                <div>
                  <div className="text-[28px] font-bold leading-none text-[#1B1B1B] sm:text-[32px]">
                    {timer.seconds}
                  </div>
                  <div className="mt-1.5 text-[11.5px] text-[#666666]">Seconds</div>
                </div>
              </div>

              <button
                type="button"
                onClick={onShopNow}
                className="group mt-7 inline-flex items-center gap-2 rounded-full bg-[#1C3E22] px-6 py-2.5 text-[13.5px] font-medium text-white transition-all duration-200 hover:bg-[#142E19]"
              >
                <span>Shop Now</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
              </button>
            </div>
          </div>

          {/* Right Vertical Portrait Card */}
          <div
            data-reveal="fade-up"
            className="relative hidden overflow-hidden rounded-2xl md:block"
          >
            <img
              src="/assets/images/summer-right.jpg"
              alt="Woman in white spa robe enjoying sunlit morning glow"
              loading="lazy"
              className="h-[340px] w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-2.5 rounded-xl border border-white/60"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
