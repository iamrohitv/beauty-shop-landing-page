import { ArrowRight } from 'lucide-react';

interface CircularSealProps {
  className?: string;
  size?: number;
  onClick?: () => void;
}

/**
 * Serrated dark botanical green circular badge with rotating "SHOP NOW" ring
 * and centered gold inner circle with white arrow, matching Hero & About Us.
 */
export function CircularSeal({ className = '', size = 86, onClick }: CircularSealProps) {
  // 20-point scalloped gear path
  const points = 20;
  const outerR = 48;
  const innerR = 44;
  const cx = 50;
  const cy = 50;
  let d = '';
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const angle = (i * Math.PI) / points;
    const x = cx + r * Math.cos(angle);
    const y = cy + r * Math.sin(angle);
    d += `${i === 0 ? 'M' : 'L'}${x.toFixed(2)},${y.toFixed(2)} `;
  }
  d += 'Z';

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Shop Now"
      style={{ width: size, height: size }}
      className={`group relative inline-flex items-center justify-center rounded-full transition-transform duration-300 hover:scale-105 ${className}`}
    >
      <svg
        viewBox="0 0 100 100"
        className="h-full w-full drop-shadow-md"
        aria-hidden="true"
      >
        <path d={d} fill="#1C3E22" />
        <defs>
          <path
            id="sealTextPath"
            d="M 50,50 m -32,0 a 32,32 0 1,1 64,0 a 32,32 0 1,1 -64,0"
          />
        </defs>
        <g className="spin-slow origin-center" style={{ transformOrigin: '50px 50px' }}>
          <text
            fill="#FFFFFF"
            fontSize="7.4"
            fontWeight="600"
            letterSpacing="2.3"
            className="uppercase"
          >
            <textPath href="#sealTextPath" startOffset="2%">
              SHOP NOW • SHOP NOW • SHOP NOW •
            </textPath>
          </text>
        </g>
        <circle cx="50" cy="50" r="20" fill="#B88E4A" />
      </svg>
      <span className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <ArrowRight className="h-4 w-4 text-white transition-transform duration-300 group-hover:translate-x-0.5" />
      </span>
    </button>
  );
}
