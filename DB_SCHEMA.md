# CoodyFitness — Database Schema

> PostgreSQL schema for future backend. MVP has no database.

## Tables

### users

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | UUID | PRIMARY KEY, DEFAULT gen_random_uuid() | User ID |
| email | VARCHAR(255) | UNIQUE, NOT NULL | Login email |
| name | VARCHAR(100) | NOT NULL | Display name |
| password_hash | VARCHAR(255) | NOT NULL | Bcrypt hash |
| created_at | TIMESTAMPTZ | DEFAULT NOW() | Registration time |
| updated_at | TIMESTAMPTZ | DEFAULT NOW() | Last update |
| is_active | BOOLEAN | DEFAULT true | Account status |
| subscription_tier | VARCHAR(20) | DEFAULT 'free' | free / pro |

---

### fitness_profiles

Stores the latest fitness intake form data per user.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | UUID | PRIMARY KEY | Profile ID |
| user_id | UUID | FK → users.id | Owner |
| goal | VARCHAR(30) | NOT NULL | weight_loss / fat_loss / etc. |
| gender | VARCHAR(10) | NOT NULL | male / female / other |
| age | SMALLINT | NOT NULL | Age in years |
| height_cm | DECIMAL(5,1) | NOT NULL | Height |
| weight_kg | DECIMAL(5,1) | NOT NULL | Current weight |
| target_weight_kg | DECIMAL(5,1) | NOT NULL | Goal weight |
| body_fat_pct | DECIMAL(4,1) | NULLABLE | Optional |
| waist_cm | DECIMAL(5,1) | NULLABLE | Optional |
| activity_level | VARCHAR(30) | NOT NULL | Enum |
| experience_level | VARCHAR(20) | NOT NULL | beginner / intermediate / advanced |
| workout_location | VARCHAR(10) | NOT NULL | gym / home / both |
| workout_days | SMALLINT | NOT NULL | 3–6 |
| workout_duration | SMALLINT | NOT NULL | Minutes |
| daily_steps | INTEGER | NOT NULL | |
| diet_type | VARCHAR(20) | NOT NULL | veg / non_veg / eggetarian |
| food_preferences | TEXT | NULLABLE | |
| food_avoid | TEXT | NULLABLE | |
| allergies | TEXT | NULLABLE | |
| medical_conditions | TEXT | NULLABLE | |
| injuries | TEXT | NULLABLE | |
| budget | VARCHAR(10) | NOT NULL | low / medium / high |
| state | VARCHAR(50) | NOT NULL | |
| city | VARCHAR(50) | NULLABLE | |
| sleep_hours | DECIMAL(3,1) | NOT NULL | |
| stress_level | VARCHAR(20) | NOT NULL | low / moderate / high / very_high |
| created_at | TIMESTAMPTZ | DEFAULT NOW() | |
| updated_at | TIMESTAMPTZ | DEFAULT NOW() | |

---

### fitness_plans

Stores AI-generated plans.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | UUID | PRIMARY KEY | Plan ID |
| user_id | UUID | FK → users.id, NULLABLE | NULL for anonymous |
| profile_id | UUID | FK → fitness_profiles.id, NULLABLE | Profile snapshot |
| markdown | TEXT | NOT NULL | Full AI response |
| prompt_used | TEXT | NOT NULL | Prompt sent to AI |
| model | VARCHAR(50) | NOT NULL | AI model used |
| tokens_used | INTEGER | NULLABLE | Token count |
| created_at | TIMESTAMPTZ | DEFAULT NOW() | |

**Indexes:**
```sql
CREATE INDEX idx_fitness_plans_user_id ON fitness_plans(user_id);
CREATE INDEX idx_fitness_plans_created_at ON fitness_plans(created_at DESC);
```

---

### progress_logs

Weekly progress tracking entries.

| Column | Type | Constraints | Description |
|--------|------|-------------|-------------|
| id | UUID | PRIMARY KEY | Log ID |
| user_id | UUID | FK → users.id | Owner |
| plan_id | UUID | FK → fitness_plans.id | Related plan |
| log_date | DATE | NOT NULL | Week date |
| weight_kg | DECIMAL(5,1) | NULLABLE | Measured weight |
| waist_cm | DECIMAL(5,1) | NULLABLE | Waist measurement |
| body_fat_pct | DECIMAL(4,1) | NULLABLE | |
| energy_level | SMALLINT | NULLABLE | 1–10 scale |
| workout_adherence | SMALLINT | NULLABLE | Sessions completed |
| notes | TEXT | NULLABLE | User notes |
| created_at | TIMESTAMPTZ | DEFAULT NOW() | |

**Unique constraint:**
```sql
ALTER TABLE progress_logs ADD CONSTRAINT uq_user_plan_date
  UNIQUE (user_id, plan_id, log_date);
```

---

## Migrations

Use a migration tool like `node-pg-migrate` or `Prisma`.

```bash
# Example with Prisma
npx prisma migrate dev --name init
npx prisma migrate deploy  # production
```

## Entity Relationships

```
users
  │
  ├──< fitness_profiles (one user, many profiles)
  │
  ├──< fitness_plans (one user, many plans; plans may be anonymous)
  │
  └──< progress_logs (one user, many log entries)
            │
            └──→ fitness_plans (each log tied to a plan)
```
