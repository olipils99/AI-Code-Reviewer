# NOT worth using anymore -> there is way better tools out there!

Paste code, pick a language, and get structured feedback from Claude: bugs, security, performance, best practices, and line-by-line fixes.

Next.js 14 · TypeScript · Tailwind · Anthropic API

## Setup

```bash
cp .env.example .env   # add ANTHROPIC_API_KEY
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## How it works

1. Browser sends `POST /api/review` with `{ code, language }`.
2. Server builds a prompt (`src/lib/prompt.ts`) and calls Claude.
3. Response is parsed as JSON (`src/lib/parse-review.ts`) and shown in the UI.

The API key stays on the server (`ANTHROPIC_API_KEY`). Nothing is stored in a database.

## Docs

[docs/PROJECT_EXPLAINED.md](docs/PROJECT_EXPLAINED.md) — full project walkthrough in French.

## Scripts

| Command        | Description        |
|----------------|--------------------|
| `npm run dev`  | Development server |
| `npm run build`| Production build   |
| `npm run start`| Run production     |
| `npm run lint` | ESLint             |
