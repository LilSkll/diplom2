# NeuroLingo Rebuild

Redesigned comparative linguistics app with a new UX/UI and rebuilt syntax-tree experience.

## What This Version Includes

- Modern UI with clean cards, responsive layout, and dark mode.
- Reworked sentence analysis flow with presets and clearer output tabs.
- Custom SVG constituency-tree renderer (no external tree widget dependency).
- GPT-driven translation, grammar analysis, POS breakdown, and cross-language comparison.
- Secure server-side OpenAI integration via environment variables.

## Tech Stack

- Frontend: `React + Vite + TypeScript + TailwindCSS + Framer Motion`
- API for deploy: `Vercel Serverless Function` (`api/analyze.js`)
- Local API server (optional): `Node.js + Express` (`server/`)

## Local Run

```bash
npm install
npm install --prefix client
npm install --prefix server
npm run dev
```

- Frontend: `http://localhost:5173`
- Local backend: `http://localhost:8787`

## Environment Variables

### Local (`server/.env`, optional for local backend)

```env
PORT=8787
CLIENT_ORIGIN=http://localhost:5173
OPENAI_API_KEY=sk-...
OPENAI_MODEL=gpt-4.1-mini
```

### Vercel (Project Settings -> Environment Variables)

- `OPENAI_API_KEY` (required)
- `OPENAI_MODEL` (optional, default: `gpt-4.1-mini`)
- `VITE_API_BASE_URL` (optional; leave empty for same-domain `/api`)

## Vercel Deployment Notes

- `vercel.json` is already configured for this project.
- Static frontend output is published from `client/dist`.
- API calls are served by `/api/analyze`.
- SPA rewrite excludes `/api/*`, so frontend routes and API routes both work.
