# Experiment 12 (Practical 9) — Deployment & Serverless LLM Widget (Viva Notes)
**Student:** Tanmay Gupta | **Project:** PulseTask AI Capstone

## Deployment Note
After pushing a change to the linked GitHub repository, the hosting platform (Vercel/Netlify) automatically detects the push via webhook, rebuilds the static assets and `/api/chat` serverless function, and publishes the updated live site in about 20–45 seconds.

## Viva Questions & Answers

### 1. What is a serverless function, and why use one instead of calling the AI service directly from the browser?
A serverless function is a small, on-demand backend endpoint managed by the hosting platform that runs only when requested. Calling the AI API through `/api/chat` keeps the secret API key on the server (never exposed in browser DevTools or network traffic) and lets us validate input and enforce token limits safely.

### 2. What is an environment variable and why do we use one for secrets?
An environment variable (`process.env.AI_API_KEY`) is a configuration value injected into the server runtime from the hosting dashboard rather than written into source code. Keeping secrets in environment variables prevents API keys from leaking into public GitHub repositories and makes key rotation easy.

### 3. What is a system prompt?
A system prompt is the hidden initial instruction sent to the AI model (`role: "system"`) that defines its persona, scope, and constraints—for example, instructing the assistant to act as a concise task helper and reply in at most three sentences.

### 4. How does your site update when you push to GitHub?
Connecting the GitHub repository configures continuous deployment (CI/CD). Every `git push` to the `main` branch triggers a webhook that pulls the latest commit, deploys both the frontend files and serverless functions, and updates the public URL automatically.
