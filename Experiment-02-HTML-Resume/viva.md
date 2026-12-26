# Experiment 2 — Semantic HTML5 Resume (Viva Notes)
**Student:** Tanmay Gupta | **Course:** ESC-101L Internet & Web Basics Lab

## Viva Questions & Answers

### 1. What are semantic HTML5 elements and why are they preferred over generic `<div>` tags?
Semantic tags like `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<address>`, and `<footer>` describe the *meaning* of the content inside them. Compared to plain `<div>` containers, they make the markup easier to maintain, help search engines index page structure accurately, and allow screen readers to jump directly between landmarks.

### 2. When should you use a `<table>` versus a `<ul>` in a resume?
A `<table>` is best for structured multi-column data such as Education (Degree, Institution, Year) where each cell aligns to a row and column header. An unordered list (`<ul>`) is better for flat collections of items like technical skills where order or column relationships are not needed.

### 3. Why is the `<meta name="viewport">` tag important in `<head>`?
It instructs mobile browsers to match the page width to the device's screen width at a 1:1 initial zoom scale instead of shrinking a wide desktop layout down to a tiny, unreadable view.
