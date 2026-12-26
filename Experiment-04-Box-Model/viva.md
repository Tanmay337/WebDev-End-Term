# Experiment 4 (Practical 1) — Box Model, Typography & Backgrounds (Viva Notes)
**Student:** Tanmay Gupta | **Course:** ESC-101L Internet & Web Basics Lab

## Margin Collapsing Observation
When two sibling `<p>` elements sit one above the other and each has `margin-bottom: 30px` and `margin-top: 30px`, the gap measured between them in DevTools is **`30px`**, not `60px`. In CSS normal block flow, adjacent vertical margins **collapse** into a single margin equal to the larger of the two values (unlike horizontal margins, or padding/borders, which always add together).

## Viva Questions & Answers

### 1. What is the difference between margin and padding?
`padding` is the **inner space** between an element's content and its border, and it shares the element's background color (for example, the white space inside each `.card`). `margin` is the transparent **outer space** outside the border that pushes neighboring elements apart (for example, the `18px` gap between cards).

### 2. What does `background-size: cover` do?
`background-size: cover` scales a background image proportionally so it **completely covers** the entire container area without stretching or distorting its aspect ratio. If the container's aspect ratio differs from the image's, the overflowing edges are cropped cleanly (usually paired with `background-position: center` so the focal area stays centered).

### 3. Why is `border-box` easier to work with than `content-box`?
With the default `content-box`, any `padding` and `border` are **added on top of** an element's declared `width` and `height`, which makes elements unexpectedly wider and harder to align. With `box-sizing: border-box`, the declared `width` and `height` already **include** content, padding, and border, keeping card and layout dimensions predictable.
