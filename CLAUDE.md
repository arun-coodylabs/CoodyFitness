# CoodyFitness — Claude Code Instructions

## Project Purpose

CoodyFitness is an AI-powered fitness coaching single-page application (SPA) for Kerala and India users. It collects detailed user health/fitness data, generates a structured AI prompt, sends it to OpenAI, and returns a personalized fitness + nutrition plan.

## Monorepo Layout

```
CoodyFitness/
  frontend/    React 19 + Vite + TypeScript + Tailwind CSS v4
  backend/     Node.js + Express + MongoDB Atlas + OpenAI
```

---

## Frontend (`frontend/`)

### Tech Stack
- React 19 + Vite 8
- TypeScript (strict, verbatimModuleSyntax enabled)
- Tailwind CSS v4 (via `@tailwindcss/vite` plugin)
- lucide-react, react-markdown + remark-gfm

### Coding Rules — TypeScript
- Always use `import type { ... }` for type-only imports (verbatimModuleSyntax is enabled)
- Prefix intentionally-unused parameters with `_` (e.g., `_unused`)
- No `any` types

### Coding Rules — React
- Functional components only, no class components
- Props interfaces defined inline or in `types/fitness.ts`
- Keep components focused — split if a component exceeds ~200 lines

### Tailwind CSS v4
- Uses `@import "tailwindcss"` in index.css (not `@tailwind` directives)
- Plugin: `tailwindcss` imported from `@tailwindcss/vite` in vite.config.ts
- Custom result markdown styles in `index.css` under `.result-content`

### File Naming
- Components: PascalCase (`FitnessForm.tsx`)
- Utilities/prompts: camelCase (`mockResponse.ts`)
- Types: camelCase (`fitness.ts`)

### Style Guidelines
- Color palette: emerald-600/700/800/900, lime-400, white, gray-50/100/200
- Cards: `rounded-2xl`, `shadow-sm`, `border border-gray-100`
- Inputs: `rounded-xl`, `border-gray-200`, `focus:ring-emerald-500`
- Buttons: `rounded-xl` or `rounded-2xl` with gradient backgrounds
- No emojis in code or comments — only in user-facing JSX strings

### Frontend Directory Structure
```
frontend/src/
  components/      # Hero, FitnessForm, ResultCard, LoadingState
  prompts/         # fitnessCoachPrompt.ts (kept for reference)
  types/           # fitness.ts TypeScript interfaces
  utils/           # mockResponse.ts (kept as fallback)
  App.tsx          # Calls backend API, owns plan/loading/error state
```

### API Integration
- `App.tsx` sends form data to `POST /api/fitness/generate` on the backend
- Maps camelCase `FitnessFormData` → snake_case API payload via `toApiPayload()`
- Backend URL comes from `import.meta.env.VITE_API_BASE_URL`
- Set in `frontend/.env` as `VITE_API_BASE_URL=http://localhost:5000`

---

## Backend (`backend/`)

### Tech Stack
- Node.js (ESM, `"type": "module"`)
- Express 4, Mongoose 8, OpenAI SDK 4.77+, CORS, dotenv

### Coding Rules
- Use `async/await` with `try/catch`, never raw Promises
- All OpenAI calls use `openai.responses.create()` (Responses API)
- MongoDB collection name must stay `fitness_data`
- Never expose `OPENAI_API_KEY` or `MONGODB_URI` to the frontend

### Backend Directory Structure
```
backend/src/
  config/
    db.js            # Mongoose connectDB()
    openai.js        # OpenAI client singleton
  controllers/
    fitnessController.js  # generatePlan, getHistory, getPlanById
  models/
    FitnessData.js   # Mongoose schema, collection: fitness_data
  routes/
    fitnessRoutes.js # Express Router
  utils/
    buildFitnessPrompt.js  # Builds the full LLM prompt from form data
  middleware/
    errorHandler.js  # Central error handler
  server.js          # App entry point
```

### Key Endpoints
| Method | Path | Handler |
|--------|------|---------|
| GET | `/health` | inline in server.js |
| POST | `/api/fitness/generate` | `generatePlan` |
| GET | `/api/fitness/history` | `getHistory` |
| GET | `/api/fitness/:id` | `getPlanById` |

---

## Environment Files

| File | Purpose |
|------|---------|
| `backend/.env` | `MONGODB_URI`, `OPENAI_API_KEY`, `OPENAI_MODEL`, `PORT`, `FRONTEND_URL` |
| `frontend/.env` | `VITE_API_BASE_URL` |

Both `.env` files are git-ignored. Never commit them.
