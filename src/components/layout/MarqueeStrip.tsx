import { MARQUEE_ITEMS } from '../../data/storeData';

function GoldBotanicalMark() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 text-[#B88E4A]" fill="currentColor" aria-hidden="true">
      <path d="M12 2c2 5.2 4.8 8 10 10-5.2 2-8 4.8-10 10-2-5.2-4.8-8-10-10 5.2-2 8-4.8 10-10z" />
    </svg>
  );
}

export function MarqueeStrip() {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div
      className="marquee-strip w-full overflow-hidden bg-[#1C3E22] py-3 text-white"
      aria-label="Product categories ticker"
    >
      <div className="marquee-track flex items-center gap-10">
        {repeated.map((label, idx) => (
          <div key={`${label}-${idx}`} className="flex shrink-0 items-center gap-10">
            <span className="text-[14px] font-medium tracking-[0.01em] text-white/95">
              {label}
            </span>
            <GoldBotanicalMark />
          </div>
        ))}
      </div>
    </div>
  );
}
