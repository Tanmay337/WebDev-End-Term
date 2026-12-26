# Experiment 8 (Practical 5) — JavaScript DOM To-Do & Sticky Notes (Viva Notes)
**Student:** Tanmay Gupta | **Project:** Tanmay Tasks & Sticky Board

## Security Check (XSS Prevention)
Typing `<img src=x onerror=alert(1)>` into an input and inserting it via `innerHTML` parses the string as live HTML, executing the `onerror` JavaScript payload (Cross-Site Scripting). Building elements with `document.createElement()` and assigning user text via `textContent` escapes the input as plain text so the tag displays harmlessly without executing.

## Viva Questions & Answers

### 1. What is event delegation and why do you need it here?
Event delegation attaches a single click listener to a stable parent element (`#todo-list`) instead of separate listeners on every `<li>`. Because tasks are created and destroyed dynamically on every `render()`, delegating through `e.target.closest(".todo-item")` and `e.target.matches(...)` handles all current and future items cleanly with less memory.

### 2. Why is the task data kept in an array instead of reading it back from the page?
Keeping an array of objects (`{ id, text, done }`) as a single source of truth makes filtering, counting unfinished items, deleting, and re-rendering predictable and bug-free. The DOM only reflects the current state rather than storing business logic.

### 3. Why is putting user text into `innerHTML` dangerous?
`innerHTML` invokes the browser's HTML parser on raw strings, allowing malicious scripts (`<script>`, `onerror`, `onclick`) injected by a user to steal data or hijack the page (XSS). Using `textContent` prevents HTML parsing entirely.
