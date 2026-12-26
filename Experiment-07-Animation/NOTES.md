# Experiment 7 (Practical 4) — Transitions, Animations & Media Queries (Viva Notes)
**Student:** Tanmay Gupta | **Project:** PulseNote Motion

## Performance & Breakpoint Notes
- **Why animate `transform` and `opacity` instead of `top`, `left`, or `margin`:** Changing `top`, `left`, or `margin` triggers browser layout recalculation (reflow) and repaint on every frame, causing jank. `transform` and `opacity` run directly on the GPU compositor layer for smooth 60fps motion.
- **Breakpoint changes:**
  - **360px (Mobile base):** Single-column card stack and wrapped navbar links centered on a second row.
  - **768px (Tablet):** Navbar links return to one horizontal row, hero title enlarges to `2.6rem`, and cards switch to a 2-column grid.
  - **1280px (Desktop):** Card container caps at `1100px` centered and expands to a 3-column grid.

## Viva Questions & Answers

### 1. What is the difference between a transition and an animation?
A CSS **transition** smoothly interpolates between two states only when triggered by a state change (such as `:hover`, `:focus-visible`, or toggling a class). A CSS **animation** (`@keyframes`) can run automatically on load, loop infinitely (like the spinner or pulsing CTA), and define multiple intermediate keyframes.

### 2. Why do developers write mobile-first CSS?
Mobile-first CSS starts with simple, single-column base styles for small screens and progressively enhances layout via `min-width` media queries. This keeps stylesheets cleaner, avoids overriding desktop rules back down, and ensures fast rendering on mobile devices.

### 3. Why should a site respect `prefers-reduced-motion`?
Continuous motion, parallax, or pulsing animations can cause dizziness, nausea, or migraines for users with vestibular disorders. Honoring `@media (prefers-reduced-motion: reduce)` disables non-essential motion so the page remains accessible and comfortable.
