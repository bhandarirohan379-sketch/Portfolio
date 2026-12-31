---
name: frontend-code-craftsman
description: Clean frontend architecture, semantic HTML5, modular Modern CSS3, Vanilla ES6+ JavaScript with GSAP CDNs, DRY component hygiene, asset optimization, and zero-error cross-browser stability.
---

# Frontend Code Craftsman

Use this skill for all code architecture, file organization, markup semantics, CSS maintainability, JavaScript engineering, and media asset optimization.

## 1. Primary Tech Stack

Default to a lean, zero-bloat, production-grade web stack unless the user explicitly requests React/Next.js + Tailwind:
- **Markup:** Semantic **HTML5** (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`, `<figure>`, `<figcaption>`).
- **Styling:** Modular **Modern CSS3** using CSS Custom Properties, CSS Grid, Flexbox, `clamp()`, `:has()`, `:focus-visible`, and logical properties (`padding-block`, `margin-inline`).
- **Interactivity & Motion:** Clean **Vanilla JavaScript (ES6+)** organized with clear module/IIFE boundaries, paired with **GSAP + ScrollTrigger** (and optionally **Lenis**) via pinned, reliable CDNs (e.g., `cdnjs` or `jsdelivr`).

## 2. Modular File Architecture

Maintain strict separation of concerns across the project workspace:
- `index.html` — Clean semantic document structure, Open Graph/meta tags, Google Fonts `<link>`, deferred scripts.
- `css/tokens.css` — All design tokens (colors, typography, fluid scales, spacing, radii, z-index layers, easings).
- `css/main.css` — Reset/base styles, layout grids, reusable component classes, responsive breakpoints, and reduced-motion overrides.
- `js/animations.js` — Dedicated motion engine (Lenis smooth scroll, GSAP hero choreography, ScrollTrigger reveals, magnetic buttons, custom cursor).
- `js/main.js` — Application logic (mobile navigation drawer, active section tracking, interactive filters/modals, form validation/copy-email actions, current year).
- `assets/images/` — Optimized raster/WebP imagery (including `profile.webp` / `profile.jpg` / `profile.png`).
- `assets/icons/` — Crisp inline or external SVGs.

## 3. Code Quality & Engineering Discipline

- **Zero Inline Style Clutter:** Never scatter inline `style="..."` attributes in HTML (except dynamic CSS custom properties set by JS such as `--mouse-x` / `--mouse-y` or stagger indices `--i`).
- **DRY Reusable Components:** Build composable utility and component classes (`.btn`, `.btn--primary`, `.btn--ghost`, `.card`, `.glass`, `.badge`, `.section-header`) rather than duplicating rules per section.
- **Zero Console Errors:** Guard all DOM queries (`if (!el) return;`), handle missing CDN globals gracefully (progressive enhancement so content is visible even if GSAP fails to load), and clean up event listeners properly.
- **Semantic Accessibility:**
  - Exactly one `<h1>` per page; logical heading hierarchy (`h1` -> `h2` -> `h3`).
  - Use `<button type="button">` for actions and `<a href="...">` for navigation—never clickable `<div>`s.
  - Include `aria-label`, `aria-expanded`, and `aria-controls` on icon-only buttons and mobile menus.
  - Provide a "Skip to content" link for keyboard users.

## 4. Asset & Image Handling

- **Profile Picture Framing:**
  - Render the user's profile portrait from `assets/images/` with `object-fit: cover; object-position: center top;` (adjusting focal point to keep eyes/face well-framed).
  - Apply a crisp hairline border (`1px solid var(--border-hairline)`), subtle inner highlight, and refined ambient glow matching the palette.
  - Set explicit `width` and `height` (or CSS `aspect-ratio`) to prevent Cumulative Layout Shift (CLS).
- **Performance & Accessibility:**
  - Add meaningful, descriptive `alt` attributes to all informative images; use `alt=""` and `aria-hidden="true"` for purely decorative elements.
  - Keep the hero portrait eager-loaded (`fetchpriority="high"`), and apply `loading="lazy"` + `decoding="async"` to all below-the-fold project thumbnails and media.
  - Prefer modern formats (`.webp`, `.avif`, inline `<svg>` for icons).

## 5. Cross-Browser & Viewport Verification

- Ensure `-webkit-backdrop-filter` accompanies `backdrop-filter` for Safari compatibility.
- Prevent unintended horizontal scrollbars using `overflow-x: clip` (preferred over `overflow-x: hidden` so `position: sticky` continues working).
- Verify clean rendering and zero console errors across `375px`, `768px`, `1280px`, and `1536px` viewports.
