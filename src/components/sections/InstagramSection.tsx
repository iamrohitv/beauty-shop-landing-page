import { SectionHeading } from '../ui/SectionHeading';

const INSTA_LEFT_COL1 = [
  { src: '/assets/images/insta-1.jpg', alt: 'Skincare glow routine in soft morning light' },
  { src: '/assets/images/insta-2.jpg', alt: 'Applying hydrating botanical facial serum' },
];

const INSTA_LEFT_COL2 = [
  { src: '/assets/images/insta-3.jpg', alt: 'Natural beauty ritual with cream jar' },
  { src: '/assets/images/insta-4.jpg', alt: 'Morning skincare application on glowing skin' },
];

const INSTA_RIGHT_COL1 = [
  { src: '/assets/images/insta-6.jpg', alt: 'Brushing makeup gently in studio mirror' },
  { src: '/assets/images/insta-7.jpg', alt: 'Cleansing routine with soft cotton pads' },
];

const INSTA_RIGHT_COL2 = [
  { src: '/assets/images/insta-8.jpg', alt: 'Evening botanical skincare routine' },
  { src: '/assets/images/insta-9.jpg', alt: 'Glowing complexion mirror check' },
];

function InstaTile({ src, alt }: { src: string; alt: string }) {
  return (
    <a
      href="#newsletter"
      className="group block aspect-square overflow-hidden rounded-xl bg-white shadow-xs"
    >
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
      />
    </a>
  );
}

export function InstagramSection() {
  return (
    <section id="instagram" className="bg-[#F5F5F5] py-16 sm:py-20">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
        <SectionHeading
          eyebrow="Follow Us"
          titlePrefix="Follow Us On"
          titleHighlight="Instagram"
        />

        {/* 5-Column Symmetric Collage Mosaic (2 + 2 + 1 Center + 2 + 2) */}
        <div
          data-reveal="fade-up"
          className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-[1fr_1fr_1.65fr_1fr_1fr]"
        >
          {/* Col 1 */}
          <div className="grid grid-cols-1 gap-3 sm:gap-4">
            {INSTA_LEFT_COL1.map((item) => (
              <InstaTile key={item.src} {...item} />
            ))}
          </div>

          {/* Col 2 */}
          <div className="grid grid-cols-1 gap-3 sm:gap-4">
            {INSTA_LEFT_COL2.map((item) => (
              <InstaTile key={item.src} {...item} />
            ))}
          </div>

          {/* Center Large Feature Square */}
          <a
            href="#newsletter"
            className="group col-span-2 block aspect-square overflow-hidden rounded-2xl bg-white shadow-xs lg:col-span-1 lg:aspect-auto lg:h-full"
          >
            <img
              src="/assets/images/insta-center.jpg"
              alt="Beauty Shop Instagram featured skincare routine portrait"
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
            />
          </a>

          {/* Col 4 */}
          <div className="grid grid-cols-1 gap-3 sm:gap-4">
            {INSTA_RIGHT_COL1.map((item) => (
              <InstaTile key={item.src} {...item} />
            ))}
          </div>

          {/* Col 5 */}
          <div className="grid grid-cols-1 gap-3 sm:gap-4">
            {INSTA_RIGHT_COL2.map((item) => (
              <InstaTile key={item.src} {...item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
