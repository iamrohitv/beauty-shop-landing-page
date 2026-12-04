import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { FAQS } from '../../data/storeData';
import { SectionHeading } from '../ui/SectionHeading';

export function FaqSection() {
  const [openId, setOpenId] = useState<string>('faq-2'); // Second item expanded by default

  return (
    <section id="faqs" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6">
        <SectionHeading
          eyebrow="FAQs"
          titlePrefix="Question?"
          titleHighlight="Look here."
        />

        {/* Accordion + Contact Us Card */}
        <div className="mt-10 grid grid-cols-1 items-start gap-7 lg:grid-cols-[1.85fr_1fr]">
          {/* Left Accordion Stack */}
          <div className="space-y-3.5">
            {FAQS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div
                  key={item.id}
                  className={`overflow-hidden rounded-xl border transition-colors duration-200 ${
                    isOpen
                      ? 'border-[#1C3E22] bg-[#1C3E22] text-white'
                      : 'border-[#EBEBEB] bg-white text-[#1B1B1B] hover:border-[#D5D5D5]'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? '' : item.id)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-[15px] font-semibold"
                  >
                    <span>{item.question}</span>
                    {isOpen ? (
                      <Minus className="h-4 w-4 shrink-0 text-white" />
                    ) : (
                      <Plus className="h-4 w-4 shrink-0 text-[#4F4F4F]" />
                    )}
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-[13.5px] leading-[1.65] text-white/80">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right Contact Support Card */}
          <aside className="flex flex-col items-center rounded-2xl bg-[#1C3E22] px-7 py-10 text-center text-white">
            {/* Overlapping White + Gold Speech Bubble Icon */}
            <svg viewBox="0 0 64 56" className="h-14 w-16" aria-hidden="true">
              <path
                d="M8 14c0-4.4 3.6-8 8-8h24c4.4 0 8 3.6 8 8v15c0 4.4-3.6 8-8 8H24l-9 7v-7h-1c-3.3 0-6-2.7-6-6V14z"
                fill="#FFFFFF"
              />
              <circle cx="22" cy="21" r="2.1" fill="#1C3E22" />
              <circle cx="28" cy="21" r="2.1" fill="#1C3E22" />
              <circle cx="34" cy="21" r="2.1" fill="#1C3E22" />
              <path
                d="M34 25c0-3.3 2.7-6 6-6h12c3.3 0 6 2.7 6 6v10c0 3.3-2.7 6-6 6h-2v6l-7-6h-3c-3.3 0-6-2.7-6-6V25z"
                fill="#B88E4A"
                fillOpacity="0.92"
              />
            </svg>

            <h3 className="mt-5 text-[18px] font-bold text-white">
              You have different questions?
            </h3>
            <p className="mt-2.5 max-w-[260px] text-[13px] leading-[1.6] text-white/75">
              Our team will answer all your questions. We ensure a quick response.
            </p>

            <a
              href="#newsletter"
              className="mt-6 inline-flex items-center justify-center rounded-full bg-white px-6 py-2.5 text-[13.5px] font-semibold text-[#1C3E22] transition-colors hover:bg-[#F3F3F3]"
            >
              Contact Us
            </a>
          </aside>
        </div>

        {/* Bottom 3-Column Trust Features Bar */}
        <div className="mt-14 grid grid-cols-1 gap-6 pt-4 sm:grid-cols-3">
          {/* Free Shipping */}
          <div className="flex items-center gap-4">
            <div className="relative flex h-12 w-12 shrink-0 items-center justify-center">
              <span className="absolute bottom-1 right-1 h-7 w-7 rounded-full bg-[#E9DFCD]" />
              <svg viewBox="0 0 36 36" className="relative z-10 h-9 w-9" fill="none" stroke="#1B1B1B" strokeWidth="1.6" aria-hidden="true">
                <path d="M18 4L6 10.5V25.5L18 32L30 25.5V10.5L18 4Z" strokeLinejoin="round" />
                <path d="M6 10.5L18 17L30 10.5M18 17V32" strokeLinejoin="round" />
                <path d="M12 7.2L24 13.7" stroke="#B88E4A" strokeWidth="1.8" />
              </svg>
            </div>
            <div>
              <h3 className="text-[15.5px] font-bold text-[#1B1B1B]">Free Shipping</h3>
              <p className="mt-0.5 text-[12.5px] text-[#666666]">
                Free shipping for order above $50
              </p>
            </div>
          </div>

          {/* Flexible Payment */}
          <div className="flex items-center gap-4">
            <div className="relative flex h-12 w-12 shrink-0 items-center justify-center">
              <span className="absolute bottom-1 right-1 h-7 w-7 rounded-full bg-[#E9DFCD]" />
              <svg viewBox="0 0 36 36" className="relative z-10 h-9 w-9" fill="none" stroke="#1B1B1B" strokeWidth="1.6" aria-hidden="true">
                <rect x="5" y="9" width="26" height="19" rx="3.5" />
                <path d="M23 16.5H31V21.5H23C21.6 21.5 20.5 20.4 20.5 19C20.5 17.6 21.6 16.5 23 16.5Z" fill="#B88E4A" fillOpacity="0.35" />
                <circle cx="24" cy="19" r="1" fill="#1B1B1B" />
              </svg>
            </div>
            <div>
              <h3 className="text-[15.5px] font-bold text-[#1B1B1B]">Flexible Payment</h3>
              <p className="mt-0.5 text-[12.5px] text-[#666666]">
                Multiple secure payment options
              </p>
            </div>
          </div>

          {/* 24x7 Support */}
          <div className="flex items-center gap-4">
            <div className="relative flex h-12 w-12 shrink-0 items-center justify-center">
              <span className="absolute bottom-1 right-1 h-7 w-7 rounded-full bg-[#E9DFCD]" />
              <svg viewBox="0 0 36 36" className="relative z-10 h-9 w-9" fill="none" stroke="#1B1B1B" strokeWidth="1.6" aria-hidden="true">
                <path d="M8 19V16C8 10.5 12.5 6 18 6C23.5 6 28 10.5 28 16V19" />
                <rect x="5.5" y="17.5" width="4.5" height="8" rx="2" fill="#B88E4A" fillOpacity="0.35" />
                <rect x="26" y="17.5" width="4.5" height="8" rx="2" fill="#B88E4A" fillOpacity="0.35" />
                <path d="M28 25.5C28 28 25 29.5 20 29.5H17" strokeLinecap="round" />
              </svg>
            </div>
            <div>
              <h3 className="text-[15.5px] font-bold text-[#1B1B1B]">24×7 Support</h3>
              <p className="mt-0.5 text-[12.5px] text-[#666666]">
                We support online all days.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
