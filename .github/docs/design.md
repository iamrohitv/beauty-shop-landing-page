# Design System & Frame-by-Frame Specification

This document codifies the exact visual tokens, typography, surface alternation, iconography, and section geometry extracted from `blessecomm_pindown.io_1796460375.mp4`.

## 1. Color Tokens

The interface uses an organic luxury botanical palette pairing deep forest green with warm champagne gold across alternating pure white and soft alabaster surfaces.

| Token | Hex | Role |
|---|---|---|
| `--color-brand-green` | `#1C3E22` | Primary dark botanical green (Top bar, Marquee strips, Primary CTAs, Stats bar, Weekly banner, Active FAQ item, Newsletter CTA) |
| `--color-brand-green-hover` | `#142E19` | Hover/active state for primary dark green buttons |
| `--color-brand-gold` | `#B88E4A` | Highlighted display heading words, category/stats numbers, star ratings, left carousel button, leaf separators |
| `--color-brand-gold-aa` | `#9F7634` | WCAG-adjusted gold for smaller accent text/links on light backgrounds |
| `--color-surface-white` | `#FFFFFF` | Navbar, Categories, Best Sellers, Summer Deals, New Arrivals, Blogs, FAQs, Footer card |
| `--color-surface-alabaster` | `#F5F5F5` | Hero canvas, About Us, Deals of the Day, Testimonials, Instagram, Newsletter, Footer outer backdrop |
| `--color-ink-primary` | `#1B1B1B` | Primary headings and product titles |
| `--color-ink-secondary` | `#666666` | Body copy, descriptions, strikethrough prices, metadata |
| `--color-border-subtle` | `#E6E6E6` | Dividers, inactive FAQ borders, card hairlines |

## 2. Typography

- **Primary Sans (`Plus Jakarta Sans`)**: Clean geometric-humanist sans-serif for display headings (`600`/`700`, tight `-0.02em` tracking), body text (`14px–16px`, `1.6` line-height), navigation, and badges.
- **Script Accent (`Great Vibes` / `Dancing Script`)**: Used exclusively for the founder signature (`Jenny Alexander`) in the About Us section.
- **Numeric Discipline**: All countdown timers (`05 : 12 : 30 : 25`) and prices (`$35.00`) apply `font-variant-numeric: tabular-nums` to eliminate layout jitter during live ticks.

## 3. Section Rhythm & Surface Alternation

1. **Top Utility Bar** (`#1C3E22`) — Phone `+123-456-789`, 20% off promo + `Sign up now`, 5 circular white social icons.
2. **Main Header** (`#FFFFFF`) — `Beauty Shop.` logo mark, 7 nav items, 4 utility icon actions (Search, Wishlist, Cart, Account).
3. **Hero** (`#F5F5F5`) — Subtle botanical dot pattern, pill badge (`Glow with Confidence, Shop with Trust`), 2-line split-color H1 (`Your Ultimate Beauty & Cosmetics Hub`), primary/secondary CTAs, model portrait with palm leaves, rotating `SHOP NOW` scalloped seal, floating `Fast Delivery` and `Secure Payment` pills.
4. **Marquee Ticker #1** (`#1C3E22`) — Infinite scrolling category strip with gold botanical leaf separators.
5. **Shop By Category + Dual Promo Cards** (`#FFFFFF`) — 5 circular category thumbnails (`Skin Care`, `Makeup`, `Hair Care`, `Fragrances`, `Nail Care`) + 2 rounded split banners (`Flat 25% Discount` light card, `Flat 20% Discount` dark green card).
6. **About Us** (`#F5F5F5`) — 2x2 rounded collage with diagonal green/gold frame borders, sparkles, centered `SHOP NOW` seal, `24+ / 2500+ / 99%` dark green metrics pill, and `Jenny Alexander` signature.
7. **Our Best Sellers Products** (`#FFFFFF`) — Filterable category pills, product grid (`SilkSculpt Serum`, `SilkSkin Serum`, `Argan Glow`, `Argan Glow Lotion`) with top-left discount badge, top-right quick-action stack, and featured countdown overlay on card 1.
8. **Summer Glow Deals** (`#FFFFFF`) — 3-column bento: 2 portrait photography frames flanking a central `#F5F5F5` countdown card decorated with palm fronds.
9. **Marquee Ticker #2** (`#1C3E22`).
10. **Deals of the Day + Weekly Deals Banner** (`#F5F5F5`) — 2 horizontal split product deal cards (`Smooth Foundation`, `Smooth Body Cream`) above a full-width dark green banner (`Amazing Savings: Weekly Beauty Must-Haves`).
11. **Marquee Ticker #3** (`#1C3E22`).
12. **New Arrival Products** (`#FFFFFF`) — Tall `50% Off / 10 JAN - 20 JAN` promo card on the left + 3x2 product card grid (`AquaAura Wellness`, `Velvet Rose`, `Herbal Haven`, `Essence Body Gel`, `HydraLuxe Serum`, `OceanMist Moisturizer`).
13. **Testimonials** (`#F5F5F5`) — 5-avatar selector row with enlarged active portrait, prev/next gold & green arrow controls, star rating `5.0`, and customer quote.
14. **Our Latest News & Blogs** (`#FFFFFF`) — 3 editorial cards with bottom-left category pills, author/date meta, and `Read More` links.
15. **Marquee Ticker #4** (`#1C3E22`).
16. **Follow Us On Instagram** (`#F5F5F5`) — 5-column symmetric photo mosaic (2 + 2 + 1 large center + 2 + 2).
17. **Marquee Ticker #5** (`#1C3E22`).
18. **FAQs + Trust Strip** (`#FFFFFF`) — 6-item accordion (item 2 active `#1C3E22` by default) + dark green `You have different questions?` contact card + 3-column trust strip (`Free Shipping`, `Flexible Payment`, `24×7 Support`).
19. **Newsletter** (`#F5F5F5`) — Centered heading, `25% off` subtitle, pill email input + `Subscribe` button.
20. **Footer** (`#FFFFFF` card on `#F5F5F5` base) — Brand summary + social icons, 4 link/contact columns, and copyright + language/currency bar.
