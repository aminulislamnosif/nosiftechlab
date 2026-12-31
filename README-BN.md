# NOSIF TECH LAB — Gemini AI setup

This repository contains a starter site and a Cloudflare Pages Function for Gemini AI.

## Add the secret
Cloudflare Dashboard → Workers & Pages → your Pages project → Settings → Variables and Secrets. Add a secret named GEMINI_API_KEY with your Gemini API key as the value. Never put the key in public source code or GitHub.

## Deploy
Connect this repository to Cloudflare Pages. Framework preset: None. Build command: blank. Build output directory: / (repository root). Pages Functions in functions/ deploy automatically. The chat endpoint is /api/chat.
