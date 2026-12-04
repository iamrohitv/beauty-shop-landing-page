# Frontend Architecture

## 1. Technology Stack

- **Framework**: React 19 + TypeScript + Vite
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`) + semantic CSS custom properties in `src/index.css`
- **Animation & Smooth Scroll**: `gsap` + `@gsap/react` (`ScrollTrigger`, `useGSAP`) + `lenis`
- **Icons**: `lucide-react` for crisp, consistent UI stroke icons + custom inline SVG marks exclusively for the botanical brand seal, logo emblem, and leaf divider motifs.

## 2. Component & Directory Architecture

```text
src/
├── App.tsx                       # Root storefront layout, Lenis + GSAP lifecycle, modal/drawer state
├── main.tsx                      # Entry point
├── index.css                     # Font imports, color tokens, marquee & reduced-motion utilities
├── data/
│   └── storeData.ts              # Typed arrays: categories, products, deals, testimonials, blogs, faqs
├── hooks/
│   ├── useCountdown.ts           # Live 1-second interval hook for product & Summer Glow timers
│   └── useStoreState.ts          # Cart, wishlist, active category tab, quick-view, search, toast state
├── components/
│   ├── layout/
│   │   ├── TopBar.tsx            # Announcement bar + social links
│   │   ├── Navbar.tsx            # Sticky header, mobile drawer, Search/Wishlist/Cart/Account badges
│   │   ├── MarqueeStrip.tsx      # Reusable CSS/GSAP infinite botanical divider strip
│   │   └── Footer.tsx            # 5-column footer + locale/currency selector
│   ├── ui/
│   │   ├── CircularSeal.tsx      # Rotating serrated botanical "SHOP NOW" seal badge
│   │   ├── ProductCard.tsx       # Standardized product card (badge, quick actions, optional timer, rating)
│   │   └── SectionHeading.tsx    # Shared eyebrow + two-tone heading (ink + gold)
│   ├── sections/
│   │   ├── HeroSection.tsx
│   │   ├── CategorySection.tsx
│   │   ├── AboutSection.tsx
│   │   ├── BestSellersSection.tsx
│   │   ├── SummerDealsSection.tsx
│   │   ├── DealsOfTheDaySection.tsx
│   │   ├── NewArrivalsSection.tsx
│   │   ├── TestimonialsSection.tsx
│   │   ├── BlogsSection.tsx
│   │   ├── InstagramSection.tsx
│   │   ├── FaqSection.tsx
│   │   └── NewsletterSection.tsx
│   └── modals/
│       ├── CartDrawer.tsx        # Slide-over shopping bag with quantity & subtotal
│       ├── QuickViewModal.tsx    # Product quick-view modal with Esc & focus management
│       └── SearchModal.tsx       # Live catalog search overlay
```

## 3. State & Data Flow

- **Unidirectional Store Context / Hook (`useStoreState`)**:
  - `cart`: `CartItem[]` persisted in memory with add, remove, increment/decrement, and subtotal calculation.
  - `wishlist`: `Set<string>` toggling product IDs with instant heart icon fill and screen-reader `role="status"` announcements.
  - `activeCategory`: Controls Best Sellers tab filtering (`All`, `Skin Care`, `Make Up`, `Hair Care`, `Fragrances`, `Nail Care`, `Body Care`, `Accessories & Tools`).
  - `quickViewProduct` & `isCartOpen` & `isSearchOpen`: Controlled overlay states with `Escape` key dismissal and body scroll lock coordination with Lenis.

## 4. Motion & Smooth Scroll Pipeline

- **Lenis Smooth Scroll**: Instantiated once at root (`lerp: 0.085`), synchronized with `ScrollTrigger.update` via `gsap.ticker`, and bypassed automatically when `prefers-reduced-motion: reduce` is active.
- **GSAP Scroll Choreography**:
  - Hero enters immediately on mount with staggered headline, subtitle, CTAs, and floating badges (while keeping interactive controls clickable before completion).
  - Below-the-fold sections animate once (`once: true`, `start: "top 85%"`) using GPU-composited `transform` (`y`, `scale`) and `autoAlpha` only.
  - Marquee strips run via hardware-accelerated CSS `translate3d` animation, pausing on hover/focus and disabling under reduced motion.
- **Cleanup**: Every GSAP animation is scoped inside `useGSAP(..., { scope: rootRef })` so React StrictMode double-mounts revert cleanly without orphaned ScrollTriggers.

## 5. Local Asset Strategy

All photography is generated locally and stored under `public/assets/images/` in WebP/PNG format with explicit aspect ratios, `loading="lazy"` below the fold, and descriptive `alt` attributes—zero external stock URLs or remote CDNs.
