import { useState, type FormEvent } from 'react';

interface NewsletterSectionProps {
  onSubscribed: (email: string) => void;
}

export function NewsletterSection({ onSubscribed }: NewsletterSectionProps) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
    onSubscribed(trimmed);
    setEmail('');
  };

  return (
    <section id="newsletter" className="bg-[#F5F5F5] py-16 sm:py-20">
      <div className="mx-auto max-w-[720px] px-4 text-center sm:px-6">
        <p className="text-[13px] font-medium text-[#4A4A4A]">Our Newsletter</p>
        <h2 className="mt-2 text-[28px] font-bold leading-[1.2] tracking-[-0.02em] text-[#1B1B1B] sm:text-[36px]">
          Subscribe to Our Newsletter to
          <br />
          Get <span className="text-[#B88E4A]">Updates on Our Latest Offers</span>
        </h2>
        <p className="mt-3 text-[13.5px] text-[#666666]">
          Get 25% off on your first order just by subscribing to our newsletter
        </p>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="mx-auto mt-7 flex max-w-[490px] flex-col items-center gap-3 sm:flex-row"
        >
          <label htmlFor="newsletter-email" className="sr-only">
            Email address
          </label>
          <input
            id="newsletter-email"
            type="email"
            name="email"
            autoComplete="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (error) setError('');
            }}
            placeholder="Enter Email Address"
            aria-invalid={Boolean(error)}
            aria-describedby={error ? 'newsletter-error' : undefined}
            className="h-12 min-h-[48px] w-full flex-none rounded-full bg-white px-5 text-[16px] text-[#1B1B1B] placeholder-[#8C8C8C] shadow-xs ring-1 ring-black/5 focus:ring-2 focus:ring-[#1C3E22] sm:flex-1 sm:text-[14px]"
          />
          <button
            type="submit"
            className="h-12 w-full shrink-0 rounded-full bg-[#1C3E22] px-7 text-[14px] font-medium text-white transition-colors duration-200 hover:bg-[#142E19] sm:w-auto"
          >
            Subscribe
          </button>
        </form>

        {error && (
          <p id="newsletter-error" role="alert" className="mt-2.5 text-[13px] font-medium text-[#B91C1C]">
            {error}
          </p>
        )}

        {submitted && !error && (
          <p role="status" className="mt-3 text-[13px] font-medium text-[#1C3E22]">
            Welcome to Beauty Shop! Your 25% off welcome code is on its way.
          </p>
        )}
      </div>
    </section>
  );
}
