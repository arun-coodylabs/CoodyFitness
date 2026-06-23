# CoodyFitness — Deployment Guide

## Local Development Setup

### Prerequisites

- Node.js 20+ (LTS recommended)
- npm 10+

### Steps

```bash
# Clone the repository
git clone <repo-url>
cd CoodyFitness

# Install dependencies
npm install

# Start development server
npm run dev
```

Opens at `http://localhost:5173`

### Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start Vite dev server with HMR |
| `npm run build` | TypeScript check + production build |
| `npm run preview` | Preview production build locally |
| `npx tsc --noEmit` | Type-check only (no build) |

---

## Environment Variables

Create a `.env` file in the project root:

```env
# AI Provider (Phase 4 — not required for MVP mock)
VITE_CLAUDE_API_KEY=sk-ant-xxxxx
VITE_OPENAI_API_KEY=sk-xxxxx

# Which AI provider to use
VITE_AI_PROVIDER=claude   # claude | openai | mock

# API Base URL (Phase 4+ with backend)
VITE_API_BASE_URL=http://localhost:3001

# Feature flags
VITE_ENABLE_PDF_EXPORT=false
VITE_ENABLE_USER_ACCOUNTS=false
```

> **Security:** Never commit `.env` to git. Add it to `.gitignore`.
> **Note:** Vite exposes only `VITE_` prefixed variables to the browser bundle.

---

## Production Build

```bash
npm run build
```

Output is in `dist/`. Files:
- `dist/index.html` — entry point
- `dist/assets/*.js` — bundled JavaScript (gzipped ~124 KB)
- `dist/assets/*.css` — bundled CSS (gzipped ~6 KB)

---

## Deployment to Vercel (Recommended)

### Option A: Vercel CLI

```bash
npm install -g vercel
vercel login
vercel --prod
```

### Option B: GitHub Integration

1. Push to GitHub
2. Go to [vercel.com](https://vercel.com) → Import Project
3. Select your repository
4. Framework preset: **Vite**
5. Build command: `npm run build`
6. Output directory: `dist`
7. Add environment variables in Vercel dashboard
8. Deploy

Vercel auto-deploys on every push to `main`.

---

## Deployment to Netlify

```bash
npm run build
# Drag-and-drop dist/ to netlify.com/drop
```

Or connect GitHub repo:
1. New site from Git
2. Build command: `npm run build`
3. Publish directory: `dist`

**Netlify `_redirects` file** (needed for SPA routing):
```
/* /index.html 200
```

Place in `public/_redirects`.

---

## Future: Backend Deployment

When adding the Node.js/FastAPI backend:

### Railway (recommended for Node.js)

```bash
railway init
railway up
```

### Environment on server

```env
DATABASE_URL=postgresql://user:pass@host:5432/coodyfitness
CLAUDE_API_KEY=sk-ant-xxxxx
JWT_SECRET=your-secret-key
NODE_ENV=production
PORT=3001
```

### Database

- **Managed PostgreSQL:** Supabase (free tier available), Railway Postgres, Neon
- Run migrations before deploying: `npx prisma migrate deploy`

---

## Performance Notes

- Current bundle: ~398 KB JS, ~31 KB CSS (before gzip)
- Gzipped: ~124 KB JS, ~6 KB CSS
- No external runtime dependencies except React and markdown renderer
- Tailwind CSS v4 purges unused styles at build time — CSS is minimal
