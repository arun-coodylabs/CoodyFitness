# CoodyFitness Backend

Express + MongoDB Atlas + OpenAI Responses API backend for the CoodyFitness AI Fitness Coach.

## Setup

```bash
cp .env.example .env
# Fill in MONGODB_URI, OPENAI_API_KEY in .env
npm install
npm run dev
```

## Environment Variables

| Variable | Description |
|----------|-------------|
| `PORT` | Port to listen on (default: 5000) |
| `MONGODB_URI` | MongoDB Atlas connection string |
| `OPENAI_API_KEY` | OpenAI API key |
| `OPENAI_MODEL` | Model to use (default: gpt-4.1-mini) |
| `FRONTEND_URL` | Frontend origin for CORS (default: http://localhost:5173) |

## API Endpoints

### `GET /health`
Returns server status.

**Response:**
```json
{ "status": "ok", "message": "Fitness Coach Backend running" }
```

---

### `POST /api/fitness/generate`
Generate a personalized fitness plan and save to MongoDB.

**Request body** (all snake_case):
```json
{
  "goal": "fat_loss",
  "gender": "male",
  "age": 28,
  "height_cm": 172,
  "weight_kg": 85,
  "target_weight_kg": 72,
  "body_fat_percentage": 24,
  "waist_cm": 92,
  "activity_level": "lightly_active",
  "experience_level": "beginner",
  "workout_location": "gym",
  "workout_days": 4,
  "workout_duration": 45,
  "daily_steps": 6000,
  "diet_type": "non_veg",
  "food_preferences": "rice, fish curry",
  "food_avoid": "",
  "allergies": "",
  "medical_conditions": "",
  "injuries": "mild knee pain",
  "budget": "medium",
  "state": "Kerala",
  "city": "Kochi",
  "sleep_hours": 6.5,
  "stress_level": "moderate"
}
```

**Response (201):**
```json
{
  "success": true,
  "data": {
    "_id": "6679abc123...",
    "formData": { ... },
    "llmResponse": "# Executive Summary\n...",
    "model": "gpt-4.1-mini",
    "createdAt": "2026-06-23T10:30:00.000Z",
    "updatedAt": "2026-06-23T10:30:00.000Z"
  }
}
```

**Response (400 — missing fields):**
```json
{
  "success": false,
  "message": "Missing required fields: goal, gender"
}
```

---

### `GET /api/fitness/history`
Returns the 20 most recent generated plans (prompt field excluded).

**Response (200):**
```json
{
  "success": true,
  "count": 5,
  "data": [ { "_id": "...", "formData": { ... }, "llmResponse": "...", "createdAt": "..." } ]
}
```

---

### `GET /api/fitness/:id`
Fetch a single plan by MongoDB ObjectId.

**Response (200):**
```json
{
  "success": true,
  "data": { "_id": "...", "formData": { ... }, "prompt": "...", "llmResponse": "...", ... }
}
```

**Response (400):**
```json
{ "success": false, "message": "Invalid document ID" }
```

**Response (404):**
```json
{ "success": false, "message": "Plan not found" }
```

## MongoDB Atlas Setup

1. Go to [mongodb.com/cloud/atlas](https://mongodb.com/cloud/atlas) and create a free cluster
2. Create a database user with read/write access
3. Whitelist your IP (or use `0.0.0.0/0` for development)
4. Copy the connection string and paste it as `MONGODB_URI` in your `.env`
5. The app uses the collection `fitness_data` — it is created automatically on first insert

## Project Structure

```
backend/
  src/
    config/
      db.js            # Mongoose connection
      openai.js        # OpenAI client singleton
    controllers/
      fitnessController.js  # Business logic for all routes
    models/
      FitnessData.js   # Mongoose schema (collection: fitness_data)
    routes/
      fitnessRoutes.js # Express router
    utils/
      buildFitnessPrompt.js  # Prompt builder function
    middleware/
      errorHandler.js  # Central error handler
    server.js          # Express app entry point
  .env.example
  package.json
```
