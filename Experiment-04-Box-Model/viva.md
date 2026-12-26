# Experiment 4 (Practical 1) — Box Model, Typography & Backgrounds (Viva Notes)
**Student:** Tanmay Gupta | **Course:** ESC-101L Internet & Web Basics Lab

## Viva Questions & Answers

### 1. What does `box-sizing: border-box` do?
By default (`content-box`), `padding` and `border` are added on top of an element's declared `width` and `height`. Setting `box-sizing: border-box` makes `width` and `height` include the content, padding, and border, which keeps card sizing predictable across layouts.

### 2. What is the difference between `margin`, `padding`, and `border`?
`padding` is the inner space between the content and the border (it shares the element's background color). `border` wraps around the padding and content (for example, the `1px solid #dddddd` card frame and `3px solid #2c6397` blockquote accent). `margin` is the transparent outer space separating neighboring elements (such as the `18px` gap between cards).

### 3. How is the circular profile photo styled without distorting the image?
`border-radius: 50%` turns the equal-sided `82px × 82px` image box into a circle, `border: 3px solid #ffffff` frames it cleanly against the `#626262` banner, and `object-fit: cover` fills the circle without stretching the portrait's aspect ratio.
