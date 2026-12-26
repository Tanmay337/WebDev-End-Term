# Experiment 1 — Git & GitHub (Viva Notes)
**Student:** Tanmay Gupta | **Course:** ESC-101L Internet & Web Basics Lab

## Viva Questions & Answers

### 1. What is the difference between Git and GitHub?
Git is a distributed version control tool installed locally on my computer to track file changes, create snapshots (commits), and manage branches offline. GitHub is a cloud hosting platform built around Git where I store remote repositories, back up code, collaborate through pull requests, and publish static sites.

### 2. Why do we run `git add` before `git commit`?
`git add` moves modified files into the **staging area** (index), letting me choose exactly which changes belong in the next snapshot. `git commit` then permanently records only the staged changes into the local repository history with a descriptive message.

### 3. What does `git push -u origin main` do?
It uploads my local `main` branch commits to the remote repository named `origin` on GitHub. The `-u` (`--set-upstream`) flag links the local `main` branch to `origin/main` so future pushes only need `git push`.
