---
name: ui-ux-architect
description: Principal-level visual design system, curated typography, 60-30-10 color architecture, 8pt spacing rhythm, bento-grid composition, and mobile-first responsive layout standards for agency-grade portfolios.
---

# UI/UX Architect

Use this skill whenever designing visual systems, typography scales, color palettes, spacing tokens, component surfaces, or responsive layouts for an agency-grade portfolio.

## 1. Curated Typography & Google Fonts Pairings

Never use generic system defaults (`Arial`, `Helvetica`, `Times New Roman`, `Verdana`). Select the pairing that best matches the visual reference and load the exact weights via Google Fonts `<link>` (with `preconnect` to `https://fonts.googleapis.com` and `https://fonts.gstatic.com`, plus `display=swap`).

### Approved Industry Pairings
- **Tech & Product UI:** `Plus Jakarta Sans` or `Space Grotesk` (Headings) + `Inter` or `Geist` (Body)
- **Editorial & Minimalist:** `Instrument Serif` or `Fraunces` (Display Headings) + `Inter Tight` or `DM Sans` (Body)
- **Bold Creative & Motion:** `Syne` or `Archivo` (Headings) + `Work Sans` or `Hanken Grotesk` (Body)
- **Code / Badges / Counters / Metadata:** `JetBrains Mono` or `Space Mono`

### Fluid Typography Scale (`clamp()`)
Define fluid, proportional type tokens in `css/tokens.css` so headings scale smoothly across viewports without abrupt jumps:

```css
:root {
  --font-display: 'Plus Jakarta Sans', system-ui, sans-serif;
  --font-body: 'Inter', system-ui, sans-serif;
  --font-mono: 'JetBrains Mono', ui-monospace, monospace;

  --text-hero: clamp(2.75rem, 6vw, 5.5rem);
  --text-h1: clamp(2.25rem, 4.5vw, 4rem);
  --text-h2: clamp(1.75rem, 3vw, 2.75rem);
  --text-h3: clamp(1.25rem, 2vw, 1.625rem);
  --text-body-lg: clamp(1.0625rem, 1.25vw, 1.25rem);
  --text-body: 1rem;
  --text-sm: 0.875rem;
  --text-xs: 0.75rem;
}
```

### Typographic Polish
- Tighten display tracking (`letter-spacing: -0.03em` to `-0.04em`) and line-height (`1.02` to `1.12`) on hero headlines.
- Keep body copy readable: `line-height: 1.6`, max measure `60ch–68ch`.
- Use `font-variant-numeric: tabular-nums` on metrics, counters, and timeline dates.
- Use `text-wrap: balance` on headings and `text-wrap: pretty` on paragraphs.

## 2. Spacing Rhythm & Whitespace

Enforce a strict **8pt spacing grid** (`4px` half-step permitted only for micro-alignments like icon gaps or badge padding).

- **Spacing Tokens:** `4px` (`0.25rem`), `8px` (`0.5rem`), `16px` (`1rem`), `24px` (`1.5rem`), `32px` (`2rem`), `48px` (`3rem`), `64px` (`4rem`), `96px` (`6rem`), `128px` (`8rem`).
- **Generous Section Whitespace:** Apply `padding-block: clamp(4rem, 8vw, 8rem)` to major sections so content breathes like a flagship studio site.
- **Container Discipline:** Center primary content with `width: min(100% - 2rem, 1280px)` (expanding to `1400px` on ultra-wide viewports when appropriate).

## 3. 60-30-10 Color Architecture & Surface Hierarchy

Structure every palette around the **60-30-10 rule** using semantic CSS custom properties in `css/tokens.css`:
- **60% Primary Canvas (`--bg-primary`):** Deep, intentional base surface derived from the reference mood.
- **30% Secondary Surfaces (`--surface-card`, `--surface-elevated`, `--surface-glass`):** Subtle tonal separation for cards, navbars, and bento tiles.
- **10% Accent (`--accent-primary`, `--accent-soft`):** Reserved strictly for primary CTAs, active states, focus rings, and key highlights.

```css
:root {
  --bg-primary: #09090b;
  --surface-card: #121216;
  --surface-glass: rgba(18, 18, 22, 0.65);
  --accent-primary: #6366f1;
  --text-primary: #f4f4f5;
  --text-muted: #a1a1aa;
  --border-hairline: rgba(255, 255, 255, 0.08);
  --border-hover: rgba(255, 255, 255, 0.18);
}
```

### Surface & Contrast Rules
- **Hairline Borders:** Use `1px solid rgba(255, 255, 255, 0.08)` (dark themes) or `1px solid rgba(0, 0, 0, 0.08)` (light themes) to define edges cleanly without heavy drop shadows.
- **Glassmorphism:** Pair translucent fills (`--surface-glass`) with `backdrop-filter: blur(16px) saturate(160%)` and a subtle top inner highlight (`inset 0 1px 0 rgba(255,255,255,0.06)`).
- **WCAG AA Accessibility:** Guarantee at least `4.5:1` contrast for normal body text and `3:1` for large headings and interactive controls. Always style `:focus-visible` clearly.

## 4. Bento-Grid Layouts & Responsive Breakpoints

Design **mobile-first** and scale progressively across four core breakpoints:
- `375px` — Mobile base (single-column stack, touch-friendly `44px+` tap targets, compact sticky nav)
- `768px` — Tablet (2-column grids, expanded navigation, balanced hero split)
- `1280px` — Desktop (12-column / asymmetric Bento grids, full hover & cursor affordances)
- `1536px` — Large display (wider container cap, generous breathing room, crisp visual balance)

### Bento Grid Guidelines
- Combine asymmetric spans (`col-span-2`, `row-span-2`) to establish clear visual hierarchy—lead with the flagship case study.
- Maintain uniform internal card padding (`clamp(1.25rem, 2.5vw, 2rem)`) and consistent border radii (`16px–24px` outer, nested inner radius = `outer - padding` or proportional).
- Collapse cleanly to a 2-column grid at `768px` and a 1-column stack below `768px` without horizontal overflow (`overflow-x: clip`).
