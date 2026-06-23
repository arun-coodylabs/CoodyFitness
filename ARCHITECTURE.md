# CoodyFitness — Architecture

## Frontend Architecture

Single-page React application with no backend dependency in MVP.

```
Browser
  └── React SPA (Vite)
        ├── App.tsx          (state orchestrator)
        ├── Hero.tsx         (static marketing section)
        ├── FitnessForm.tsx  (controlled form, validation)
        ├── LoadingState.tsx (animated feedback)
        └── ResultCard.tsx   (renders markdown plan)
```

## Data Flow

```
User fills form
      │
      ▼
FitnessForm validates & calls onSubmit(FitnessFormData)
      │
      ▼
App.tsx handleFormSubmit()
      ├── Logs generateFitnessCoachPrompt(data) to console
      ├── Calls generateMockResponse(data) [MVP]
      │   └── Future: POST /api/fitness-plan with prompt
      └── Sets plan state → triggers ResultCard render
```

## Component Responsibilities

| Component | Responsibility |
|-----------|---------------|
| `Hero.tsx` | Static marketing — headline, stats, badges |
| `FitnessForm.tsx` | All 25 form fields, client-side validation, collapsible sections |
| `LoadingState.tsx` | Animated spinner with rotating status messages |
| `ResultCard.tsx` | Renders markdown via react-markdown, print button, reset |
| `App.tsx` | Owns `isLoading` and `plan` state, coordinates flow |

## AI Prompt Flow

```
FitnessFormData
      │
      ▼
generateFitnessCoachPrompt(data)   ← src/prompts/fitnessCoachPrompt.ts
      │
      ▼
Complete prompt string with all user variables interpolated
      │
      ├── MVP: ignored (mock used instead)
      └── Future: sent to AI API → streamed markdown response
```

## Type System

```
src/types/fitness.ts
  ├── FitnessFormData   (all 25 form fields)
  ├── FitnessPlan       (rawMarkdown + generatedAt)
  ├── Goal              (union type)
  ├── ActivityLevel     (union type)
  └── ... (all form field union types)
```

## Styling Architecture

- **Tailwind CSS v4** via `@tailwindcss/vite` Vite plugin
- Global base + reset in `src/index.css`
- Markdown result styles in `.result-content` class (not Tailwind — plain CSS for richer control)
- Component styles: Tailwind utility classes inline in JSX
- Color system: emerald + lime + gray palette

## Future Backend Architecture

```
CoodyFitness API (Node.js / FastAPI)
  ├── POST /api/fitness-plan
  │     ├── Receives FitnessFormData
  │     ├── Calls generateFitnessCoachPrompt()
  │     ├── Streams response from Claude/OpenAI API
  │     └── Stores plan in DB
  ├── GET  /api/plans/:id
  └── POST /api/export-pdf

Database: PostgreSQL
  ├── users
  ├── fitness_profiles
  ├── fitness_plans
  └── progress_logs
```

## Key Decisions

| Decision | Rationale |
|----------|-----------|
| No backend in MVP | Faster to ship; AI API can be called from browser initially |
| Mock response | Allows full UI/UX testing without API costs |
| react-markdown | Handles complex AI output (tables, lists, headers) cleanly |
| Tailwind v4 | Latest version, native CSS variables, smaller bundle |
| Collapsible form sections | Reduces cognitive load on mobile |
