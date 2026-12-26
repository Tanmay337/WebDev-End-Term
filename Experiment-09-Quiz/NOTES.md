# Experiment 9 (Practical 6) — Event-Driven Quiz, Emoji Picker & Leaderboard (Viva Notes)
**Student:** Tanmay Gupta | **Project:** Tanmay WebDev Quiz

## Single-Timer Observation
If `clearInterval(timerId)` is omitted before starting a new question, the previous interval keeps running alongside the new one. The countdown ticks down twice or three times as fast, causing premature timeouts and skipped questions.

## Viva Questions & Answers

### 1. What can go wrong if two timers are running at once?
Multiple intervals decrement `timeLeft` simultaneously, making the timer bar shrink erratically and triggering `handleAnswer(-1)` early—which can skip questions or corrupt the player's score.

### 2. How does your program know which screen to show?
All three views (`#start-screen`, `#quiz-screen`, `#result-screen`) share the `.screen` class. Calling `showScreen(id)` adds `.hidden` (`display: none`) to every `.screen` element and removes `.hidden` only from the target screen.

### 3. Why do we use one click listener on the options container instead of one on each button?
Option buttons are recreated from scratch for every question. Putting a single listener on `#options` avoids repeatedly attaching and cleaning up listeners and lets us identify the selected option cleanly via `e.target.dataset.i`.
