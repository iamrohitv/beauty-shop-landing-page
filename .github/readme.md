# Beauty Shop — Pixel-Faithful Botanical E-Commerce Replica

A production-ready React + TypeScript + Tailwind CSS + GSAP + Lenis implementation replicating every frame, section, typographic hierarchy, color token, and interactive cadence of the **Beauty Shop** storefront showcase (`blessecomm_pindown.io_1796460375.mp4`).

## Project Organization

```text
.
├── .github/
│   ├── readme.md                # Repository & documentation index
│   └── docs/
│       ├── design.md            # Visual system, color tokens, typography, & 16-band layout spec
│       ├── architecture.md      # Component hierarchy, state model, motion & asset pipeline
│       └── decision.md          # Architectural Decision Records (ADRs) & trade-offs
├── public/
│   └── assets/
│       └── images/              # Local bespoke beauty & product photography (WebP/PNG)
├── src/
│   ├── components/
│   │   ├── layout/              # TopBar, Navbar, MarqueeStrip, Footer
│   │   ├── sections/            # Hero, Categories, PromoBanners, AboutUs, BestSellers,
│   │   │                        # SummerDeals, DealsOfTheDay, WeeklyDealsBanner,
│   │   │                        # NewArrivals, Testimonials, Blogs, InstagramGrid,
│   │   │                        # FaqSection, TrustFeatures, Newsletter
│   │   ├── modals/              # CartDrawer, QuickViewModal, SearchModal
│   │   └── ui/                  # CircularSeal, ProductCard, CountdownTimer, StarRating
│   ├── data/                    # Typed catalog, categories, testimonials, blogs, FAQs
│   ├── hooks/                   # Lenis smooth scroll, countdown timer, reduced motion
│   └── styles/                  # Design tokens & Tailwind v4 configuration
└── package.json
```

## Key Features Implemented

- **16-Band Exact Visual Parity**: Top utility bar, sticky botanical navbar, hero with floating trust badges & rotating seal, 5 signature category marquee dividers, circular category showcase, split promo banners, 2x2 About Us collage with stats bar & cursive signature, filterable Best Sellers with live countdown, Summer Glow Deals bento, Deals of the Day split cards, Weekly Deals banner, New Arrivals bento grid, interactive Customer Testimonials carousel, News & Blogs, Instagram 9-tile collage, interactive FAQ accordion + Contact card, 3-column Trust strip, Newsletter subscription, and 5-column Footer.
- **Interactive Storefront State**: Category tab filtering, live ticking countdown timers (`tabular-nums`), interactive Wishlist toggles, Quick View product modal, Slide-over Shopping Cart drawer with quantity controls & subtotal, Search overlay, Testimonial avatar/arrow switching, FAQ expand/collapse, and Newsletter validation.
- **Accessibility & Motion Discipline**: Full keyboard navigation, `:focus-visible` rings, semantic landmarks, `aria-live` status updates, and `gsap.matchMedia()` / `prefers-reduced-motion` support.

## Documentation

- [Design System & Frame Specification](docs/design.md)
- [Frontend Architecture & Data Flow](docs/architecture.md)
- [Engineering & Design Decisions](docs/decision.md)

## Quick Start

```bash
npm install
npm run dev
```
