# Experiment 11 (Practical 8) — Persistent Storage with localStorage (Viva Notes)
**Student:** Tanmay Gupta | **Project:** Tanmay LocalStorage Suite

## Warm-Up & Cross-Tab Sync Notes
- **String storage:** `localStorage.getItem()` always returns a string (or `null`). Passing a raw JavaScript object to `setItem()` converts it via `.toString()` into the unusable string `"[object Object]"`.
- **Two-tab `storage` event:** The `window` `storage` event fires only on *other* open tabs sharing the same origin, not on the tab that called `setItem()`, because the originating tab already knows its own state changed and updates its UI directly.

## Discussion Table

| Question | Answer |
|---|---|
| About how much can one site store? | Typically around 5 MB per origin (varies slightly by browser). |
| What type of data can be stored directly? | Only UTF-16 strings (key-value pairs). |
| How long does the data last? | Persists indefinitely across reloads and browser restarts until explicitly cleared by code or the user. |
| Is it synchronous or asynchronous, and why does that matter? | Synchronous; large reads/writes block the main UI thread and can cause brief frame drops. |
| Is it safe for passwords or login tokens? Why or why not? | No—any JavaScript running on the page (including XSS scripts or third-party scripts) can read `localStorage`. |
| How is `sessionStorage` different? | `sessionStorage` is scoped to a single browser tab and is automatically cleared when that tab closes. |

## Viva Questions & Answers

### 1. Why do you need `JSON.stringify` before saving an array?
Because `localStorage` only stores plain strings. `JSON.stringify()` serializes an array or object into a structured JSON string so `JSON.parse()` can reconstruct the exact data types later.

### 2. Why is `try/catch` around `JSON.parse` important?
If stored data is manually edited, truncated, or corrupted, `JSON.parse()` throws a `SyntaxError` that would crash the whole app on startup. Wrapping it in `try/catch` lets `load()` fall back safely to an empty array or default state.

### 3. Why is `localStorage` not suitable for a login token?
`localStorage` is fully accessible to any JavaScript executing in the page's origin. If an XSS vulnerability occurs, an attacker can exfiltrate the token immediately; sensitive session tokens belong in `HttpOnly`, `Secure` cookies instead.
