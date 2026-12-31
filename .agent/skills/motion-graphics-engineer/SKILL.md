---
name: motion-graphics-engineer
description: Smooth 60fps web motion engineering, inertia scrolling, GPU-accelerated GSAP/IntersectionObserver reveals, magnetic micro-interactions, custom cursor mechanics, and reduced-motion accessibility.
---

# Motion Graphics Engineer

Use this skill whenever designing, choreographing, or implementing scroll physics, page transitions, entrance reveals, hover micro-interactions, or ambient background motion.

## 1. Core 60fps Performance Mandate

- **GPU-Accelerated Properties Only:** Animate strictly `transform` (`translate3d`, `scale`, `rotate`) and `opacity` (and `clip-path` sparingly).
- **Never Animate Layout Properties:** Do **not** animate `width`, `height`, `top`, `left`, `right`, `bottom`, `margin`, or `padding`—these trigger layout thrashing and frame drops.
- **Compositor Hygiene:** Use `will-change: transform, opacity` selectively on actively animating elements and remove or avoid applying it globally to hundreds of nodes.
- **Single RAF Loop:** Consolidate continuous pointer/scroll animations into a single `requestAnimationFrame` loop or GSAP's ticker (`gsap.ticker`).

## 2. Smooth Inertia Scrolling

- **Preferred:** Integrate **Lenis** via lightweight CDN (`@studio-freight/lenis` or `lenis`) synchronized with `GSAP ScrollTrigger`:
  - Call `lenis.on('scroll', ScrollTrigger.update)`.
  - Drive Lenis from `gsap.ticker.add((time) => lenis.raf(time * 1000))` and set `gsap.ticker.lagSmoothing(0)`.
- **Fallback / Lightweight Mode:** When Lenis is unnecessary or disabled for reduced motion, fall back cleanly to native scrolling with `scroll-behavior: smooth` on `html`.
- Ensure anchor links (`#work`, `#about`, `#contact`) smoothly scroll with sticky-navbar offset compensation.

## 3. Signature Motion Choreography

Use an expressive, damped deceleration curve for premium tactile feel:
- **CSS Easing:** `cubic-bezier(0.16, 1, 0.3, 1)` (expo-out feel)
- **GSAP Easing:** `power3.out` or `expo.out`

### Required Motion Patterns
1. **Staggered Hero Text & Element Reveals:**
   - Reveal eyebrow badge, headline lines, subheadline, CTAs, and profile portrait on initial load with tight staggered offsets (`0.06s–0.1s` stagger, `0.7s–0.9s` duration, `y: 28 -> 0`, `opacity: 0 -> 1`).
   - Keep initial above-the-fold hero usable immediately—never trap the user behind a slow preloader.
2. **Scroll-Triggered Reveals:**
   - Use `GSAP ScrollTrigger` (or `IntersectionObserver` with `threshold: 0.15` and `once: true`) to trigger clean fade-and-slide entrances as sections enter the viewport (`start: 'top 85%'`).
   - Stagger sibling cards in bento grids (`stagger: 0.08`) so grids ripple into place organically.
3. **Magnetic CTA Buttons (Desktop):**
   - On pointer-fine devices (`(hover: hover) and (pointer: fine)`), subtly translate primary CTA buttons toward the cursor within a bounded radius (`6px–12px` max pull) and spring back cleanly on `pointerleave`.
4. **Custom Cursor Follower (Desktop Only):**
   - Render a lightweight, pointer-events-none cursor ring/dot only on `(hover: hover) and (pointer: fine)` devices.
   - Interpolate position with `lerp` (`0.15–0.22`) using `transform: translate3d(x, y, 0)`.
   - Morph scale/opacity when hovering interactive links, buttons, or project cards (`data-cursor="view"`). Never instantiate or show it on touch devices.
5. **Card Hover Elevation:**
   - On hover, lift cards with `transform: translateY(-4px)` and brighten hairline border (`--border-hover`) using `transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.3s ease`.
   - Optionally track pointer coordinates (`--mouse-x`, `--mouse-y`) for a subtle radial spotlight border/surface sheen.

## 4. Subtle Ambient Background Motion

- Create depth without visual noise using a lightweight, GPU-friendly ambient layer:
  - Soft radial gradient mesh orbs drifting slowly (`18s–30s` keyframes using `transform: translate3d` + `scale`) behind content (`pointer-events: none; z-index: -1`).
  - Optional ultra-subtle SVG noise/grain overlay (`opacity: 0.03–0.05`) rendered via inline data-URI SVG or static CSS pattern—never heavy per-frame canvas noise on mobile.
- Throttle or simplify ambient layers on small viewports to preserve battery and 60fps.

## 5. Accessibility: Reduced Motion (Mandatory)

Always respect user OS preferences via both CSS and JavaScript:

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

In JavaScript, check `const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;` before initializing Lenis, GSAP scroll triggers, magnetic buttons, or custom cursors—ensure all content remains immediately visible (`opacity: 1; transform: none`) when reduced motion is enabled.
