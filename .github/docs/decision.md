# Architectural & Design Decisions (ADRs)

## ADR-001: Exact Frame Fidelity Over Generic Template Overrides
- **Context**: Design skills prescribe anti-slop layouts and copy guidelines, while the user explicitly instructed to *"keep every frame as it is and do make a replica"* of `blessecomm_pindown.io_1796460375.mp4`.
- **Decision**: Preserve 100% of the visual layout, 16-band sequence, `#1C3E22` / `#B88E4A` / `#F5F5F5` / `#FFFFFF` palette, product names, headings, and visual proportions from the video frames, while upgrading all underlying code, interactive widgets, accessibility semantics, and asset hosting to production standards.
- **Consequences**: Every section matches the reference video visually while functioning as a real, accessible, responsive e-commerce application.

## ADR-002: Locally Generated Bespoke Photography (`public/assets/images/`)
- **Context**: Hotlinking external URLs (Unsplash, Pexels, etc.) violates offline reliability and asset-provenance rules.
- **Decision**: Generate bespoke, editorial-grade botanical skincare & cosmetic studio photography locally using the `image-generator` pipeline, matching the lighting, warm beige/green palette, and subject framing of every slot in the video.
- **Consequences**: Zero broken images, consistent warm botanical art direction across every section, and deterministic local builds.

## ADR-003: GSAP (`useGSAP`) + Lenis Single Smooth-Scroll Engine
- **Context**: Mixing multiple JS animation libraries or scroll engines causes jitter and `ScrollTrigger` desynchronization.
- **Decision**: Standardize on **GSAP + ScrollTrigger** for entrance/scroll choreography and **Lenis** as the sole smooth-scroll driver synced to `gsap.ticker`, while keeping hover/focus/marquee states in lightweight CSS transitions/keyframes. All motion respects `(prefers-reduced-motion: reduce)`.
- **Consequences**: Smooth 60fps compositor-only motion (`transform`, `opacity`), clean React lifecycle cleanup via `useGSAP`, and full accessibility compliance.

## ADR-004: WCAG 2.2 AA Contrast & Keyboard Completeness Within Visual Fidelity
- **Context**: Warm gold accents (`#B88E4A`) on white backgrounds sit near the 3:1 threshold for large text, and carousel/accordion/quick-action controls require full keyboard accessibility.
- **Decision**: Keep `#B88E4A` for large bold display accents (`>= 28px`, 3:1 threshold) and darken small gold text links/sub-labels slightly (`#966E2E`) where body/small-text contrast requires 4.5:1; pair every color/icon control with clear `aria-label`s, `:focus-visible` outlines, native `<button>`/`<a>` elements, and `role="status"` live announcements.
- **Consequences**: Preserves the exact visual aesthetic of the video while meeting accessible keyboard and screen-reader standards.

## ADR-005: Responsive Adaptation Across Desktop, Tablet, and Mobile
- **Context**: The reference video displays the full desktop layout scaled into a 9:16 frame.
- **Decision**: Render the exact desktop composition at `1280px–1440px` (`max-w-[1240px]` centered container) and gracefully adapt multi-column grids, filter tabs, promo banners, and navigation drawer down to `768px` (tablet) and `375px`/`390px` (mobile) with zero horizontal overflow.
- **Consequences**: Faithful desktop replica plus first-class mobile usability.
