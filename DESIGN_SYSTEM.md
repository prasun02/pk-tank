# PK-TANK Design System

An original, SaaS-inspired visual language built for international credibility, clear operational storytelling, and strong desktop, tablet, and mobile readability.

---

## 1. Brand Color System (`src/app/globals.css`)

| Role | Token | Hex | Usage |
| :--- | :--- | :--- | :--- |
| Deep Navy Surface | `--color-navy-950` | `#050f22` | Final CTA backdrop, footer, subpage hero panels |
| Primary Ink / Navy | `--color-navy-900` | `#0a1d3a` | Primary headings, secondary buttons, active tabs, workflow hubs |
| Primary Brand Blue | `--color-brand-600` | `#1d5fff` | Primary CTAs, active links, focus rings, key accents |
| Brand Blue Hover | `--color-brand-700` | `#1448d6` | Primary button hover states |
| Soft Brand Tint | `--color-brand-50` | `#eef4ff` | Active nav items, soft badges, icon containers |
| Refined Teal Accent | `--color-teal-600` | `#0d9488` | Positive outcomes, workflow completion states, checkmarks |
| Deep Teal Text | `--color-teal-700` | `#0f766e` | Accessible high-contrast teal labels on light tints |
| Bright Teal (Dark UI) | `--color-teal-400` | `#2dd4bf` | Section kickers and indicators on deep-navy backgrounds |
| Soft Teal Tint | `--color-teal-50` | `#f0fdfa` | Pill badges, before/after "after" container, callouts |
| Light Content Surface | `--color-surface` | `#ffffff` | Primary reading sections & elevated cards |
| Soft Neutral Band | `--color-surface-muted` | `#f7f9fc` | Alternating section backgrounds for visual rhythm |
| Structural Border | `--color-border-light` | `#dce5f0` | Card outlines, section dividers, table lines |

---

## 2. Typography Scale

Self-hosted variable webfonts bundled locally via `@fontsource-variable` (zero runtime external font dependencies):

- **Display / Headings (`--font-display`):** `Plus Jakarta Sans Variable` (`font-extrabold`, tight tracking `-0.025em`)
  - Hero `h1`: `text-3xl sm:text-5xl` (`30px` → `48px`, `leading-[1.1]`)
  - Section `h2`: `text-2xl sm:text-3xl lg:text-4xl` (`24px` → `36px`)
  - Card / Panel `h3`: `text-lg sm:text-2xl` (`18px` → `24px`)
- **Body / UI (`--font-sans`):** `Inter Variable`
  - Lead prose: `text-base sm:text-lg` (`16px` → `18px`, `leading-relaxed`)
  - Standard body: `text-sm sm:text-base` (`14px` → `16px`)
  - Metadata / microcopy: `text-xs` (`12px`)
- **Technical / Mono (`--font-mono`):** `JetBrains Mono` / `Cascadia Code` for reference IDs (`PKT-`), package badges (`START`, `GROW`), and numeric calculator readouts.

---

## 3. Spacing & Layout Grid

- **Container Max Width:** `max-w-7xl` (`1280px`) with responsive horizontal padding `px-4 sm:px-6 lg:px-8`.
- **Section Vertical Rhythm:** `py-16 sm:py-20` on major homepage bands, alternating pure white (`#ffffff`) and cool neutral (`#f7f9fc`) surfaces separated by `1px` hairline borders (`#dce5f0`).
- **Border Radii:** `rounded-xl` (`12px`) for buttons/inputs, `rounded-2xl` (`16px`) for cards/diagrams, `rounded-3xl` (`24px`) for primary interactive containers.

---

## 4. Core Reusable Components

| Component | Location | Responsibility |
| :--- | :--- | :--- |
| Primary & Secondary Buttons | Shared Tailwind classes + `.focus-ring` | Solid `#1d5fff` primary, `#0a1d3a` dark neutral, bordered white secondary; minimum `40px–44px` tap target height |
| Form Controls | `ClientInquiryForm.tsx`, `ReferralInquiryForm.tsx` | 2-step progressive inquiry form, explicit `<label htmlFor>`, `aria-invalid`, inline validation, currency toggle (`BDT` / `USD`) |
| Project Showcase & Cards | `HeroProjectShowcase.tsx`, `ProjectCard.tsx`, `StatusBadge.tsx` | Authentic `16:10` screenshots, honest status badges (`Prototype`, `Demonstration`, `Previously Deployed`), screen count |
| Interactive Solution Finder | `SolutionFinder.tsx` | 6 business-challenge selector tabs mapping dynamically to recommended services, benefits, proof, and prefilled inquiry links |
| Graphical Service Diagrams | `ServiceWorkflowDiagrams.tsx` | 5 original animated workflow visualizations (`workflow-automation`, `technical-support`, `business-management`, `corporate-website`, `it-operations`) |
| Before & After Comparison | `BeforeAfterComparison.tsx` | Side-by-side / focused toggle contrasting manual friction vs. structured digital workflow with illustrative disclaimer |
| Business Efficiency Calculator | `EfficiencyCalculator.tsx`, `src/lib/calculator.ts` | Live slider + numeric inputs modeling monthly/annual manual hours and illustrative reclaimed capacity with clear disclaimer |
| Service Packages | `ServicePackagesSection.tsx` | 3 structured offers covering target fit, problem, deliverables, features, scope limitations, support, and start steps |
| Screenshot Lightbox | `ScreenshotGallery.tsx` | Accessible full-screen viewer with keyboard `Escape` and `ArrowLeft`/`ArrowRight` navigation |

---

## 5. Icons

- Standard icon set: **`lucide-react`** (`16px–20px` stroke icons, `strokeWidth` default `2`), paired consistently with soft tinted square badges (`bg-[#eef4ff] text-[#1d5fff]` or `bg-[#f0fdfa] text-[#0f766e]`).

---

## 6. Motion & Reduced-Motion Guidelines

- Animations are strictly functional and explanatory (`animate-flow-dash` on workflow arrows, `animate-pulse-node` on central hubs, `animate-panel-enter` on tab transitions).
- **Mandatory Accessibility Rule (`globals.css`):** `@media (prefers-reduced-motion: reduce)` disables all custom keyframe animations, smooth scroll, and transition durations so motion-sensitive users experience zero discomfort.

---

## 7. Accessibility Guidelines (WCAG 2.1 AA Targets)

- Skip-to-content link (`#main-content`) in root layout.
- Semantic landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`) and proper heading hierarchy (`h1` → `h2` → `h3`).
- Explicit `role="tablist"`, `role="tab"`, `aria-selected`, `aria-expanded`, `aria-controls`, `role="dialog"`, `aria-modal`, `role="alert"`, and `aria-live="polite"` on interactive panels and forms.
- High-contrast text pairs (`#0a1d3a` on `#ffffff` > 16:1; `#475569` on `#ffffff` > 7:1; `#ffffff` on `#1d5fff` > 4.6:1).
- Zero horizontal overflow across mobile (`390px`), tablet (`768px`), and desktop (`1440px`).
