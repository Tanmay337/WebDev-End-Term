# Experiment 6 (Practical 3) — Page Layout with CSS Grid (Viva Notes)
**Student:** Tanmay Gupta | **Project:** Tanmay Analytics Dashboard & Photo Gallery

## Gallery Grid Explanation
Using `grid-template-columns: repeat(auto-fit, minmax(220px, 1fr))` automatically adds more columns as the window widens whenever another `220px` track can fit, and distributes leftover space equally across all columns. Setting `grid-auto-flow: dense` tells the browser to backfill empty gaps left behind by multi-column (`.wide`) or multi-row (`.tall`, `.big`) images with smaller items that appear later in the DOM.

## Viva Questions & Answers

### 1. When would you use Grid rather than Flexbox?
Use CSS Grid for **two-dimensional layouts** where both rows and columns must line up together—such as full-page admin dashboards with a fixed sidebar, header, KPI strip, chart, table, and footer, or asymmetrical photo galleries with spanning tiles.

### 2. What does `1fr` mean, and how is it different from `100%`?
`1fr` represents one fraction of the **remaining free space** in the grid container *after* fixed tracks (like the `220px` sidebar) and `gap` spaces are subtracted. Using `100%` ignores gaps and sibling fixed tracks, which causes horizontal overflow.

### 3. What is the difference between `auto-fit` and a fixed number of columns?
A fixed count like `repeat(4, 1fr)` always forces 4 columns even on narrow phones, squeezing content unless overridden with media queries. `auto-fit` with `minmax(220px, 1fr)` dynamically recalculates how many columns fit the viewport automatically.
