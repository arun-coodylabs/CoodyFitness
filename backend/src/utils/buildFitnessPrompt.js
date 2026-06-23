const GOAL_LABELS = {
  weight_loss: 'Weight Loss',
  fat_loss: 'Fat Loss',
  weight_gain: 'Weight Gain',
  muscle_gain: 'Muscle Gain',
  body_recomposition: 'Body Recomposition',
};

const ACTIVITY_LABELS = {
  sedentary: 'Sedentary (little/no exercise)',
  lightly_active: 'Lightly Active (1–3 days/week)',
  moderately_active: 'Moderately Active (3–5 days/week)',
  very_active: 'Very Active (6–7 days/week)',
  extremely_active: 'Extremely Active (twice/day)',
};

/**
 * Builds a concise fitness coaching prompt.
 * Instructs the model to use compact tables and avoid verbose explanations
 * so the response stays well within the 3500 token limit.
 */
export function buildFitnessPrompt(d) {
  const goalLabel = GOAL_LABELS[d.goal] || d.goal;
  const activityLabel = ACTIVITY_LABELS[d.activity_level] || d.activity_level;

  return `You are an expert AI Fitness Coach specialising in Indian and Kerala nutrition and training.

IMPORTANT OUTPUT RULES:
- Be concise and practical — no long paragraphs
- Use compact markdown tables wherever possible
- 7-day meal plan: one compact table (Day | Breakfast | Lunch | Snack | Dinner)
- Workout plan: one weekly split table + one exercise table per day (max 5 exercises/day)
- Do NOT write long explanations for individual exercises
- Keep each section tight — quality over length
- Total response must fit within 3500 tokens

**User Profile:**
Name: ${d.name} | Goal: ${goalLabel} | Gender: ${d.gender} | Age: ${d.age}y | Height: ${d.height_cm}cm | Weight: ${d.weight_kg}kg | Target: ${d.target_weight_kg}kg
Activity: ${activityLabel} | Experience: ${d.experience_level} | Location: ${d.workout_location} | Days: ${d.workout_days}/week | Duration: ${d.workout_duration}min
Diet: ${d.diet_type} | Budget: ${d.budget} | State: ${d.state}${d.city ? ', ' + d.city : ''} | Sleep: ${d.sleep_hours}h | Stress: ${d.stress_level}
${d.food_preferences ? 'Preferred foods: ' + d.food_preferences : ''}
${d.food_avoid ? 'Avoid: ' + d.food_avoid : ''}
${d.allergies ? 'Allergies: ' + d.allergies : ''}
${d.medical_conditions ? 'Medical conditions: ' + d.medical_conditions : ''}
${d.injuries ? 'Injuries: ' + d.injuries : ''}

---

Generate the following sections in order:

## Executive Summary
2–3 sentences only. State BMI category, goal, and expected timeline.

## Body Analysis
One table: BMI | BMR | TDEE | Maintenance Calories | Goal Calories | Est. Timeline

## Calorie & Macro Targets
One table: Goal Calories | Protein (g) | Carbs (g) | Fats (g) | Water (L)

## 7-Day Kerala/India Meal Plan
Diet type: ${d.diet_type}. One compact table:
| Day | Breakfast | Lunch | Snack | Dinner | ~Kcal |
Prefer Kerala/South Indian foods (rice, sambar, thoran, puttu, fish curry, etc.). Keep meals affordable.

## Weekly Grocery List
One table grouped by category with approx INR cost/week.

## Weekly Workout Split
One table: Day | Focus | Key Exercises | Duration
${d.workout_days} training days + rest days. Location: ${d.workout_location}.

## Exercise Details
For each training day, one compact table:
| Exercise | Sets | Reps | Rest |
Max 5 exercises per day. ${d.injuries ? 'Modify for: ' + d.injuries : ''}

## Cardio Plan
One short table: Type | Frequency | Duration | Intensity

## Recovery & Lifestyle Tips
5 bullet points max. Cover sleep, stress, deload.${d.stress_level === 'high' || d.stress_level === 'very_high' ? ' Address high stress/cortisol.' : ''}

## Supplements (Optional)
One table: Supplement | Dose | Timing | Cost/Month (INR) | Priority

## Monthly Progress Expectations
One table: Week | Expected Change | Key Focus

## Common Mistakes to Avoid
5 bullet points specific to this user's goal and experience level.

## Medical Disclaimer
One short paragraph.

---
Rules: Prefer Kerala/Indian foods. Adjust for injuries/medical conditions. All tables must be valid markdown.`;
}
