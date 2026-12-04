import { useState } from 'react';
import { ArrowLeft, ArrowRight, Star } from 'lucide-react';
import { TESTIMONIALS } from '../../data/storeData';
import { SectionHeading } from '../ui/SectionHeading';

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(2); // Center avatar (Bessie Cooper) default
  const active = TESTIMONIALS[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  return (
    <section id="testimonials" className="bg-[#F5F5F5] py-16 sm:py-20">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
        <SectionHeading
          eyebrow="Testimonials"
          titlePrefix="Testimonials from"
          titleHighlight="Our Loyal Customers"
          breakAfterPrefix
        />

        {/* Avatar Selector Strip */}
        <div className="mt-8 flex items-center justify-center gap-3 sm:gap-5">
          {TESTIMONIALS.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Read testimonial from ${item.name}`}
                aria-pressed={isActive}
                className={`overflow-hidden rounded-full transition-all duration-300 ${
                  isActive
                    ? 'h-16 w-16 ring-2 ring-[#1C3E22] ring-offset-2 ring-offset-[#F5F5F5] sm:h-20 sm:w-20'
                    : 'h-11 w-11 opacity-75 hover:opacity-100 sm:h-12 sm:w-12'
                }`}
              >
                <img
                  src={item.avatar}
                  alt={item.name}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </button>
            );
          })}
        </div>

        {/* Quote Block with Left Gold / Right Green Navigation Arrows */}
        <div className="relative mx-auto mt-8 flex max-w-[920px] items-center justify-between gap-4 sm:gap-8">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous customer testimonial"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#B88E4A] text-white shadow-xs transition-transform duration-200 hover:scale-105 hover:bg-[#A67D3C]"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>

          <div className="mx-auto max-w-[600px] text-center" aria-live="polite">
            <h3 className="text-[18px] font-bold text-[#1B1B1B] sm:text-[20px]">
              {active.title}
            </h3>
            <p className="mt-3 text-[13.5px] leading-[1.7] text-[#666666] sm:text-[14px]">
              {active.quote}
            </p>

            {/* 5 Gold Stars + Numeric Score */}
            <div className="mt-4 flex items-center justify-center gap-1.5">
              <div className="flex items-center gap-0.5 text-[#E5B842]" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <span className="ml-1 text-[13px] font-semibold text-[#1B1B1B] tabular-nums">
                {active.rating}
              </span>
            </div>

            <div className="mt-3">
              <div className="text-[14.5px] font-bold text-[#1B1B1B]">{active.name}</div>
              <div className="text-[12px] text-[#777777]">{active.role}</div>
            </div>
          </div>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next customer testimonial"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#1C3E22] text-white shadow-xs transition-transform duration-200 hover:scale-105 hover:bg-[#142E19]"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
