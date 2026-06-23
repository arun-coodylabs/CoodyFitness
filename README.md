# CoodyFitness

AI-powered fitness coaching app for Kerala & India users. Collects detailed user health data, generates a structured prompt, and delivers a personalized fitness + Kerala/India nutrition plan via OpenAI.

## Monorepo Structure

```
CoodyFitness/
  frontend/    React 19 + Vite + TypeScript + Tailwind CSS v4
  backend/     Node.js + Express + MongoDB Atlas + OpenAI Responses API
```

---

## Quick Start

### 1. Backend Setup

```bash
cd backend
cp .env.example .env
```

Edit `backend/.env`:
```
PORT=5000
MONGODB_URI=<your MongoDB Atlas connection string>
OPENAI_API_KEY=<your OpenAI API key>
OPENAI_MODEL=gpt-4.1-mini
FRONTEND_URL=http://localhost:5173
```

```bash
npm install
npm run dev
# Server starts at http://localhost:5000
```

### 2. Frontend Setup

```bash
cd frontend
cp .env.example .env
```

Edit `frontend/.env`:
```
VITE_API_BASE_URL=http://localhost:5000
```

```bash
npm install
npm run dev
# App opens at http://localhost:5173
```

---

## MongoDB Atlas Setup

1. Create a free cluster at [mongodb.com/cloud/atlas](https://cloud.mongodb.com)
2. Create a **database user** with read/write access
3. Under **Network Access**, add your IP (or `0.0.0.0/0` for dev)
4. Click **Connect → Drivers**, copy the connection string
5. Replace `<password>` and set it as `MONGODB_URI` in `backend/.env`

The collection `fitness_data` is created automatically on the first plan generation.

---

## OpenAI Key Setup

1. Go to [platform.openai.com/api-keys](https://platform.openai.com/api-keys)
2. Create a new secret key
3. Set it as `OPENAI_API_KEY` in `backend/.env`
4. Ensure your OpenAI account has credits (GPT-4.1-mini is billed per token)

---

## How It Works

```
User fills 25-field form (frontend)
        │
        ▼
POST /api/fitness/generate (backend)
        ├── Validates required fields
        ├── Builds a detailed fitness coach prompt
        ├── Sends prompt to OpenAI (gpt-4.1-mini, Responses API)
        ├── Receives AI-generated markdown plan
        ├── Saves { formData, prompt, llmResponse, model } to MongoDB
        └── Returns saved document to frontend
        │
        ▼
Frontend renders llmResponse as rich markdown
```

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/health` | Server health check |
| POST | `/api/fitness/generate` | Generate + save a plan |
| GET | `/api/fitness/history` | Latest 20 plans |
| GET | `/api/fitness/:id` | Single plan by MongoDB ID |

---

## Security

- OpenAI API key lives only in `backend/.env` — never exposed to the browser
- MongoDB credentials stay in `backend/.env`
- CORS restricts requests to `FRONTEND_URL` only
- No secrets are hardcoded anywhere

---

## Tech Stack

| Layer | Stack |
|-------|-------|
| Frontend | React 19, Vite 8, TypeScript, Tailwind CSS v4, react-markdown |
| Backend | Node.js, Express 4, Mongoose 8 |
| Database | MongoDB Atlas (collection: `fitness_data`) |
| AI | OpenAI Responses API (`gpt-4.1-mini`) |

---

## Scripts

| Location | Command | Action |
|----------|---------|--------|
| `backend/` | `npm run dev` | Start backend with nodemon |
| `backend/` | `npm start` | Start backend (production) |
| `frontend/` | `npm run dev` | Start Vite dev server |
| `frontend/` | `npm run build` | TypeScript check + production build |
| `frontend/` | `npm run preview` | Preview production build |
