# Experiment 5 (Practical 2) — Responsive Layout with Flexbox (Viva Notes)
**Student:** Tanmay Gupta | **Project:** PulseNote

## Resize Test Observation
As the browser shrinks from `1400px` down to `350px`, the feature cards in `.cards` wrap automatically from **3 columns** (above ~900px) to **2 columns** (around 600px–900px) and finally **1 column** (below ~600px). No media query is needed for the cards because `display: flex`, `flex-wrap: wrap`, and `flex: 1 1 260px` automatically wrap any card that cannot fit its `260px` minimum basis and stretch remaining cards to fill the row.

## Viva Questions & Answers

### 1. What is the difference between `justify-content` and `align-items`?
`justify-content` controls how flex items are distributed along the **main axis** (horizontally in `flex-direction: row`, vertically in `column`). `align-items` aligns items along the **cross axis** (perpendicular to the main axis).

### 2. What do the three values in `flex: 1 1 260px` mean?
They are shorthand for `flex-grow: 1` (the item can expand to share leftover space), `flex-shrink: 1` (the item can shrink if the container gets narrower), and `flex-basis: 260px` (the item's ideal starting width before growing or shrinking).

### 3. When would you choose Flexbox instead of Grid?
Flexbox is ideal for **one-dimensional layouts**—either a single row (like a navigation bar or button group) or a single column (like an equal-height card where the link is pushed to the bottom with `margin-top: auto`). CSS Grid is better when rows and columns must align simultaneously in two dimensions.
