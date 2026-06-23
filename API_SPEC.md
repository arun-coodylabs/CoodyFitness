# CoodyFitness — API Specification

> These endpoints are for future backend implementation. The MVP uses client-side mock responses.

## Base URL

```
Production: https://api.coodyfitness.com/v1
Development: http://localhost:3001/v1
```

## Authentication

All protected endpoints require a Bearer token:
```
Authorization: Bearer <jwt_token>
```

---

## Endpoints

### POST /api/fitness-plan

Generate a personalized fitness plan for a user.

**Request Body:**
```json
{
  "goal": "fat_loss",
  "gender": "male",
  "age": 28,
  "heightCm": 172,
  "weightKg": 85,
  "targetWeightKg": 72,
  "bodyFatPercentage": 24,
  "waistCm": 92,
  "activityLevel": "lightly_active",
  "experienceLevel": "beginner",
  "workoutLocation": "gym",
  "workoutDays": 4,
  "workoutDuration": 45,
  "dailySteps": 6000,
  "dietType": "non_veg",
  "foodPreferences": "rice, fish curry, eggs",
  "foodAvoid": "dairy",
  "allergies": "",
  "medicalConditions": "",
  "injuries": "mild knee pain",
  "budget": "medium",
  "state": "Kerala",
  "city": "Kochi",
  "sleepHours": 6.5,
  "stressLevel": "moderate"
}
```

**Response (200):**
```json
{
  "planId": "plan_abc123",
  "markdown": "# Your Personalized Fitness Plan\n...",
  "generatedAt": "2026-06-23T10:30:00Z",
  "tokensUsed": 2840,
  "model": "claude-sonnet-4-6"
}
```

**Response (400):**
```json
{
  "error": "validation_error",
  "message": "goal is required",
  "fields": ["goal"]
}
```

**Response (429):**
```json
{
  "error": "rate_limit",
  "message": "Too many requests. Retry after 60 seconds.",
  "retryAfter": 60
}
```

---

### GET /api/plans/:id

Retrieve a previously generated plan by ID.

**Auth:** Required

**Response (200):**
```json
{
  "planId": "plan_abc123",
  "userId": "user_xyz789",
  "markdown": "# Your Personalized Fitness Plan\n...",
  "formData": { ... },
  "generatedAt": "2026-06-23T10:30:00Z"
}
```

**Response (404):**
```json
{
  "error": "not_found",
  "message": "Plan not found"
}
```

---

### GET /api/plans

List all plans for the authenticated user.

**Auth:** Required

**Query Params:**
- `page` (default: 1)
- `limit` (default: 10, max: 50)

**Response (200):**
```json
{
  "plans": [
    {
      "planId": "plan_abc123",
      "goal": "fat_loss",
      "generatedAt": "2026-06-23T10:30:00Z",
      "preview": "Based on your profile, your BMI is 28.7..."
    }
  ],
  "total": 5,
  "page": 1,
  "pages": 1
}
```

---

### POST /api/export-pdf

Generate a downloadable PDF for a plan.

**Auth:** Required

**Request Body:**
```json
{
  "planId": "plan_abc123"
}
```

**Response (200):**
```
Content-Type: application/pdf
Content-Disposition: attachment; filename="coodyfitness-plan-2026-06-23.pdf"
<binary PDF data>
```

---

### POST /api/auth/register

Register a new user.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "securepassword",
  "name": "Arun Mani"
}
```

**Response (201):**
```json
{
  "userId": "user_xyz789",
  "email": "user@example.com",
  "token": "<jwt>"
}
```

---

### POST /api/auth/login

Login and receive a JWT.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "securepassword"
}
```

**Response (200):**
```json
{
  "token": "<jwt>",
  "expiresIn": 86400
}
```

---

### POST /api/progress

Log a weekly progress entry.

**Auth:** Required

**Request Body:**
```json
{
  "planId": "plan_abc123",
  "date": "2026-06-30",
  "weightKg": 83.5,
  "waistCm": 90,
  "notes": "Feeling stronger. Energy is up."
}
```

**Response (201):**
```json
{
  "logId": "log_def456",
  "message": "Progress logged successfully"
}
```
