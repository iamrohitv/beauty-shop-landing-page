import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

import { TopBar } from './components/layout/TopBar';
import { Navbar } from './components/layout/Navbar';
import { MarqueeStrip } from './components/layout/MarqueeStrip';
import { Footer } from './components/layout/Footer';

import { HeroSection } from './components/sections/HeroSection';
import { CategorySection } from './components/sections/CategorySection';
import { AboutSection } from './components/sections/AboutSection';
import { BestSellersSection } from './components/sections/BestSellersSection';
import { SummerDealsSection } from './components/sections/SummerDealsSection';
import { DealsOfTheDaySection } from './components/sections/DealsOfTheDaySection';
import { NewArrivalsSection } from './components/sections/NewArrivalsSection';
import { TestimonialsSection } from './components/sections/TestimonialsSection';
import { BlogsSection } from './components/sections/BlogsSection';
import { InstagramSection } from './components/sections/InstagramSection';
import { FaqSection } from './components/sections/FaqSection';
import { NewsletterSection } from './components/sections/NewsletterSection';

import { CartDrawer } from './components/modals/CartDrawer';
import { QuickViewModal } from './components/modals/QuickViewModal';
import { SearchModal } from './components/modals/SearchModal';

import { useStoreState } from './hooks/useStoreState';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function App() {
  const rootRef = useRef<HTMLDivElement>(null);
  const store = useStoreState();

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectCategoryAndScroll = (category: string) => {
    store.setActiveCategory(category);
    scrollToSection('best-sellers');
  };

  // Lenis smooth scroll synced to GSAP ticker (respecting reduced motion)
  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return;

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      anchors: true,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  // Scoped GSAP entrances & subtle scroll choreography
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('[data-hero-item]', {
          y: 20,
          opacity: 0,
          duration: 0.75,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });

        gsap.from('[data-hero-float]', {
          y: 14,
          scale: 0.96,
          opacity: 0,
          duration: 0.65,
          delay: 0.25,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });

        gsap.utils.toArray<HTMLElement>('[data-reveal-group]').forEach((group) => {
          const items = group.querySelectorAll('[data-reveal-item]');
          if (!items.length) return;
          gsap.from(items, {
            y: 22,
            opacity: 0,
            duration: 0.7,
            stagger: 0.07,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: group,
              start: 'top 86%',
              once: true,
            },
          });
        });

        gsap.utils.toArray<HTMLElement>('[data-reveal="fade-up"]').forEach((el) => {
          gsap.from(el, {
            y: 24,
            opacity: 0,
            duration: 0.75,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 86%',
              once: true,
            },
          });
        });
      });
    },
    { scope: rootRef },
  );

  return (
    <div ref={rootRef} className="min-h-screen bg-white text-[#1B1B1B]">
      {/* Accessible Skip Link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[#1C3E22] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>

      {/* Live Region Toast Banner */}
      <div
        role="status"
        aria-live="polite"
        className="pointer-events-none fixed bottom-5 right-5 z-50"
      >
        {store.announcement && (
          <div className="rounded-full bg-[#1C3E22] px-5 py-2.5 text-[13px] font-medium text-white shadow-lg">
            {store.announcement}
          </div>
        )}
      </div>

      {/* Band 1: Top Utility Bar */}
      <TopBar onSignUpClick={() => scrollToSection('newsletter')} />

      {/* Band 2: Sticky Navigation Bar */}
      <Navbar
        cartCount={store.cartCount}
        wishlistCount={store.wishlist.size}
        onOpenCart={() => store.setIsCartOpen(true)}
        onOpenSearch={() => store.setIsSearchOpen(true)}
        onSelectCategory={handleSelectCategoryAndScroll}
      />

      <main id="main-content">
        {/* Band 3: Hero */}
        <HeroSection onShopNow={() => scrollToSection('best-sellers')} />

        {/* Band 4: Marquee #1 */}
        <MarqueeStrip />

        {/* Band 5: Shop By Category + Dual Promo Banners */}
        <CategorySection onSelectCategory={handleSelectCategoryAndScroll} />

        {/* Band 6: About Us */}
        <AboutSection onShopNow={() => scrollToSection('best-sellers')} />

        {/* Band 7: Best Sellers Products */}
        <BestSellersSection
          activeCategory={store.activeCategory}
          onSelectCategory={store.setActiveCategory}
          wishlist={store.wishlist}
          onToggleWishlist={store.toggleWishlist}
          onQuickView={store.setQuickViewProduct}
          onAddToCart={store.addToCart}
        />

        {/* Band 8: Summer Glow Deals */}
        <SummerDealsSection onShopNow={() => scrollToSection('deals-of-the-day')} />

        {/* Marquee #2 */}
        <MarqueeStrip />

        {/* Band 9: Deals of the Day + Weekly Deals Banner */}
        <DealsOfTheDaySection
          wishlist={store.wishlist}
          onToggleWishlist={store.toggleWishlist}
          onQuickView={store.setQuickViewProduct}
          onAddToCart={store.addToCart}
          onShopWeekly={() => scrollToSection('new-arrivals')}
        />

        {/* Marquee #3 */}
        <MarqueeStrip />

        {/* Band 10: New Arrival Products */}
        <NewArrivalsSection
          wishlist={store.wishlist}
          onToggleWishlist={store.toggleWishlist}
          onQuickView={store.setQuickViewProduct}
          onAddToCart={store.addToCart}
          onShopNow={() => scrollToSection('best-sellers')}
        />

        {/* Band 11: Customer Testimonials */}
        <TestimonialsSection />

        {/* Band 12: News & Blogs */}
        <BlogsSection />

        {/* Marquee #4 */}
        <MarqueeStrip />

        {/* Band 13: Follow Us On Instagram */}
        <InstagramSection />

        {/* Marquee #5 */}
        <MarqueeStrip />

        {/* Band 14: FAQs + Trust Strip */}
        <FaqSection />

        {/* Band 15: Newsletter */}
        <NewsletterSection
          onSubscribed={(email) =>
            store.announce(`Subscribed ${email} — 25% off code sent!`)
          }
        />
      </main>

      {/* Band 16: Footer */}
      <Footer />

      {/* Interactive Storefront Overlays */}
      <CartDrawer
        isOpen={store.isCartOpen}
        items={store.cart}
        subtotal={store.cartSubtotal}
        onClose={() => store.setIsCartOpen(false)}
        onUpdateQty={store.updateCartQty}
        onRemove={store.removeFromCart}
      />

      <QuickViewModal
        product={store.quickViewProduct}
        isWishlisted={
          store.quickViewProduct ? store.wishlist.has(store.quickViewProduct.id) : false
        }
        onClose={() => store.setQuickViewProduct(null)}
        onAddToCart={store.addToCart}
        onToggleWishlist={store.toggleWishlist}
      />

      <SearchModal
        isOpen={store.isSearchOpen}
        onClose={() => store.setIsSearchOpen(false)}
        onSelectProduct={store.setQuickViewProduct}
      />
    </div>
  );
}

export default App;
