# Mosaic — AI Character Roleplay

An original, independent roleplay platform starter built with Next.js and Groq.

## Deploy
1. Import this GitHub repository into Vercel.
2. Add the environment variable `GROQ_API_KEY` in Vercel Project Settings → Environment Variables.
3. Optionally set `GROQ_MODEL` to `openai/gpt-oss-20b`.
4. Deploy.

Create a Groq API key at https://console.groq.com/keys. Keep it server-side; never use a NEXT_PUBLIC_ prefix.

## Current MVP
- Responsive discovery homepage with sample characters and search
- Character selection and in-page chat
- Groq chat completion API route
- API key kept on the server

This is a starter MVP, not yet a complete public-scale platform. Authentication, persistent conversations, character publishing/database, moderation, reporting, rate limits, age-gating where applicable, and privacy/legal pages must be added before public launch.