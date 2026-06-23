import type { FitnessFormData } from '../types/fitness';

function calcBMI(weight: number, heightCm: number): number {
  const h = heightCm / 100;
  return parseFloat((weight / (h * h)).toFixed(1));
}

function getBMICategory(bmi: number): string {
  if (bmi < 18.5) return 'Underweight';
  if (bmi < 25) return 'Normal weight';
  if (bmi < 30) return 'Overweight';
  return 'Obese';
}

// Mifflin-St Jeor BMR
function calcBMR(weight: number, heightCm: number, age: number, gender: string): number {
  const base = 10 * weight + 6.25 * heightCm - 5 * age;
  return Math.round(gender === 'male' ? base + 5 : base - 161);
}

const ACTIVITY_MULTIPLIER: Record<string, number> = {
  sedentary: 1.2,
  lightly_active: 1.375,
  moderately_active: 1.55,
  very_active: 1.725,
  extremely_active: 1.9,
};

export function generateMockResponse(data: FitnessFormData): string {
  const weight = parseFloat(data.weightKg) || 70;
  const height = parseFloat(data.heightCm) || 170;
  const age = parseFloat(data.age) || 25;
  const targetWeight = parseFloat(data.targetWeightKg) || weight;
  const activityMult = ACTIVITY_MULTIPLIER[data.activityLevel] || 1.375;

  const bmi = calcBMI(weight, height);
  const bmiCategory = getBMICategory(bmi);
  const bmr = calcBMR(weight, height, age, data.gender);
  const tdee = Math.round(bmr * activityMult);

  const isLoss = ['weight_loss', 'fat_loss'].includes(data.goal);
  const isGain = ['weight_gain', 'muscle_gain'].includes(data.goal);
  const caloricAdjustment = isLoss ? -400 : isGain ? 300 : -100;
  const goalCalories = tdee + caloricAdjustment;

  const proteinG = Math.round(weight * (isGain ? 2.0 : 1.8));
  const fatG = Math.round((goalCalories * 0.25) / 9);
  const carbsG = Math.round((goalCalories - proteinG * 4 - fatG * 9) / 4);
  const waterL = parseFloat((weight * 0.033).toFixed(1));

  const isVeg = data.dietType === 'veg';
  const isEgg = data.dietType === 'eggetarian';
  const hasNonVeg = data.dietType === 'non_veg';

  const proteinSources = isVeg
    ? 'paneer, tofu, lentils, chickpeas, Greek yogurt, milk'
    : isEgg
    ? 'eggs, paneer, lentils, chickpeas, Greek yogurt'
    : 'chicken, fish (Kerala-style), eggs, paneer, lentils';

  const mealPlanSection = buildMealPlan(isVeg, isEgg, hasNonVeg, goalCalories, data.goal);
  const workoutSection = buildWorkoutPlan(data);

  return `# 🏋️ Your Personalized Fitness Plan

> **Generated for:** ${data.gender === 'male' ? 'Mr.' : 'Ms.'} ${data.city}, ${data.state} | Goal: **${data.goal.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase())}**

---

## 1. Executive Summary

Based on your profile, you are a **${data.experienceLevel}** with a goal of **${data.goal.replace(/_/g, ' ')}**. At ${weight} kg and ${height} cm, your BMI is **${bmi}** (${bmiCategory}). Your body needs approximately **${tdee} kcal/day** to maintain weight. We'll target **${goalCalories} kcal/day** to achieve your goal safely and sustainably. This plan is designed specifically for a ${data.dietType.replace(/_/g, '-')} lifestyle using affordable Kerala and Indian foods. Expect consistent, healthy progress with this structured approach.

---

## 2. Body Analysis

| Metric | Value | Status |
|--------|-------|--------|
| BMI | ${bmi} | ${bmiCategory} |
| BMR (Base Metabolic Rate) | ${bmr} kcal/day | Calories at complete rest |
| TDEE (Total Daily Energy Expenditure) | ${tdee} kcal/day | Based on your activity level |
| Activity Multiplier | ${activityMult}x | ${data.activityLevel.replace(/_/g, ' ')} |
| Current Weight | ${weight} kg | — |
| Target Weight | ${targetWeight} kg | ${Math.abs(targetWeight - weight).toFixed(1)} kg to go |
| Estimated Timeline | ${Math.ceil(Math.abs(targetWeight - weight) / (isLoss ? 0.5 : 0.3) * 4.3)} weeks | Realistic, healthy pace |

${data.bodyFatPercentage ? `- **Body Fat:** ${data.bodyFatPercentage}% — aim for ${isLoss ? 'below 20%' : 'maintaining muscle mass'}` : ''}
${data.waistCm ? `- **Waist:** ${data.waistCm} cm — healthy range is under ${data.gender === 'male' ? '90' : '80'} cm` : ''}
${data.medicalConditions ? `\n> ⚠️ **Note on Medical Conditions:** ${data.medicalConditions} — recommendations have been adapted accordingly. Always consult your doctor before starting.` : ''}
${data.injuries ? `\n> 🩹 **Note on Injuries:** ${data.injuries} — affected exercises have been modified or replaced.` : ''}

---

## 3. Calorie & Macro Targets

| Target | Amount |
|--------|--------|
| Maintenance Calories | ${tdee} kcal/day |
| **Goal Calories** | **${goalCalories} kcal/day** |
| Protein | **${proteinG}g/day** (${proteinG * 4} kcal) |
| Carbohydrates | **${carbsG}g/day** (${carbsG * 4} kcal) |
| Fats | **${fatG}g/day** (${fatG * 9} kcal) |
| Daily Water Intake | **${waterL} litres/day** |

**Protein Sources for you:** ${proteinSources}

**Why this split?** Protein at ~${(proteinG / weight).toFixed(1)}g/kg supports muscle retention during ${isLoss ? 'a caloric deficit' : 'muscle building'}. Carbs fuel your workouts. Fats support hormones and brain function.

---

${mealPlanSection}

---

## 5. Weekly Grocery List

| Category | Items | Est. Cost (INR/week) |
|----------|-------|---------------------|
| Grains & Cereals | Rice (1 kg), Oats (500g), Whole wheat atta (1 kg), Poha (500g) | ₹150–200 |
| Lentils & Legumes | Moong dal, Masoor dal, Chana, Rajma (250g each) | ₹120–160 |
| Vegetables | Spinach, Drumstick (muringa), Beetroot, Carrot, Beans, Tomato, Onion | ₹180–250 |
| Fruits | Banana (12 pcs), Papaya, Guava, Seasonal local fruits | ₹150–200 |
${!isVeg ? '| Non-Veg | Chicken breast (500g), Fish/Sardines (500g), Eggs (12 pcs) | ₹350–450 |' : '| Dairy & Protein | Paneer (200g), Curd (1 kg), Milk (2 litres) | ₹200–280 |'}
| Dairy | Curd (1 kg), Milk (1 litre), Buttermilk | ₹80–120 |
| Fats & Oils | Coconut oil (small), Groundnuts (200g) | ₹60–90 |
| Spices & Condiments | Turmeric, Cumin, Curry leaves, Coriander, Ginger, Garlic | ₹50–80 |
| **Total Estimate** | | **₹${isVeg ? '1000–1200' : '1200–1500'}/week** |

---

${workoutSection}

---

## 8. Cardio Plan

| Type | Frequency | Duration | Intensity | Best Time |
|------|-----------|----------|-----------|-----------|
| Brisk Walk / Outdoor Walk | Daily | 20–30 min | Moderate | Morning |
| ${isLoss ? 'HIIT (Jumping Jacks, Burpees)' : 'Steady State Cardio'} | ${isLoss ? '3x/week' : '2x/week'} | ${isLoss ? '15–20 min' : '20–30 min'} | ${isLoss ? 'High' : 'Low-Moderate'} | Post-workout |
| Cycling / Swimming | Optional | 30 min | Moderate | Evening |

**Daily Steps Target:** ${data.dailySteps || '8,000'} steps/day — use Google Fit or Apple Health to track.

**Why cardio?** ${isLoss ? 'HIIT maximizes calorie burn in less time and boosts metabolism for hours after.' : 'Light cardio improves cardiovascular health and aids recovery without burning muscle.'}

---

## 9. Recovery Plan

| Element | Recommendation |
|---------|---------------|
| Sleep | **${data.sleepHours || 7}–8 hours/night** — target 10:30 PM bedtime |
| Warm-Up | 5–10 min dynamic stretching before every workout |
| Cool-Down | 5 min static stretching + deep breathing after workout |
| Rest Days | ${7 - parseInt(data.workoutDays || '4')} days/week — walk, yoga, or light mobility work |
| Deload Week | Every 4th week: reduce weight by 40%, maintain reps |
| Foam Rolling | Quads, hamstrings, upper back — 5 min daily |

${data.stressLevel === 'high' || data.stressLevel === 'very_high' ? '> ⚡ **High Stress Alert:** Your stress level is high. Prioritize sleep and add 10 minutes of meditation or deep breathing daily. High cortisol sabotages fat loss and muscle gain.' : ''}

---

## 10. Optional Supplements

> These are optional and not required. Food-first approach always wins. Consult your doctor before starting any supplement.

| Supplement | Dosage | Timing | Est. Cost/Month | Priority |
|------------|--------|--------|-----------------|----------|
| Creatine Monohydrate | 3–5g/day | Post-workout with water | ₹600–900 | ⭐⭐⭐ High |
| Whey Protein (if budget allows) | 1 scoop (25g) | Post-workout | ₹1500–2500 | ⭐⭐ Medium |
| Vitamin D3 | 1000–2000 IU/day | Morning with food | ₹200–400 | ⭐⭐⭐ High |
| Omega-3 Fish Oil | 1g/day | With meals | ₹400–600 | ⭐⭐ Medium |
| Magnesium Glycinate | 300mg/night | Before bed | ₹300–500 | ⭐⭐ Medium (esp. if stressed) |

**Budget-friendly note:** If budget is tight, prioritize Vitamin D3 and Creatine. Skip whey — get protein from eggs, lentils, and paneer.

---

## 11. Monthly Progress Expectations

| Week | Expected Change | What to Focus On |
|------|----------------|-----------------|
| Week 1 | 0.5–1 kg loss/gain (mostly water + glycogen) | Learn the plan, build the habit |
| Week 2 | 0.3–0.7 kg true body change | Nail nutrition consistency |
| Week 3 | Clothes fitting differently, energy improving | Increase workout intensity |
| Week 4 | 1.5–3 kg total transformation | Take progress photos, measure waist |

**Month 1 Realistic Target:** ${isLoss ? `${(1.5).toFixed(1)}–3 kg of fat loss` : isGain ? '0.5–1.5 kg of muscle + weight gain' : '1–2 kg recomposition change'}

> 📸 Tip: Take a progress photo on Day 1 and Day 30 — scale weight can be misleading. Photos + measurements tell the real story.

---

## 12. Common Mistakes to Avoid

1. **Skipping breakfast** — Especially important for your goal. Have protein within 1 hour of waking.
2. **Eating too little** — Crash diets destroy muscle and slow metabolism. Stick to ${goalCalories} kcal.
3. **Inconsistent sleep** — Missing sleep raises cortisol and blocks ${isLoss ? 'fat burning' : 'muscle building'}.
4. **Ignoring water intake** — Drink ${waterL}L daily. Dehydration mimics hunger.
5. **Weekend overeating** — Two bad weekend days can undo 5 good weekdays. Plan ahead.
6. **No progressive overload** — Doing the same weights every week = no progress. Increase every 1–2 weeks.
7. **Comparing too early** — Real results show in 6–8 weeks. Trust the process and track data.

---

## 13. Final Recommendations

1. ✅ **Start today** — Plan your meals for the next 3 days right now. Buy groceries this evening.
2. 📱 **Track everything** — Use apps like HealthifyMe, MyFitnessPal, or a simple notebook. Track calories for at least 3 weeks.
3. 🏋️ **Begin workouts this week** — Even 3 days is enough to start. Consistency > perfection.
4. 💧 **Set water reminders** — Use your phone alarm to drink water every 2 hours.
5. 🔄 **Review progress in 4 weeks** — Take measurements and photos. Adjust calories by ±100 based on results.

---

> ⚠️ **Medical Disclaimer:** This plan is generated for informational purposes only and does not constitute medical advice. Consult a qualified physician, registered dietitian, or certified fitness professional before making significant changes to your diet or exercise routine, especially if you have existing medical conditions or injuries. Individual results vary based on adherence, genetics, and other factors.

---
*Plan generated by CoodyFitness AI Coach • ${new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}*`;
}

function buildMealPlan(isVeg: boolean, isEgg: boolean, _hasNonVeg: boolean, calories: number, _goal: string): string {
  const meals = isVeg ? vegMeals : isEgg ? eggMeals : nonVegMeals;
  const approxPerMeal = Math.round(calories / 4);

  return `## 4. 7-Day Kerala/India Meal Plan

> **Daily Target:** ~${calories} kcal | Diet: ${isVeg ? 'Vegetarian' : isEgg ? 'Eggetarian' : 'Non-Vegetarian'} | Kerala/South Indian Focus

${meals.map((day, i) => `### Day ${i + 1} — ${day.name}

| Meal | Food | Approx Calories |
|------|------|----------------|
| 🌅 Breakfast (7–8 AM) | ${day.breakfast} | ~${approxPerMeal - 50} kcal |
| 🍱 Lunch (12–1 PM) | ${day.lunch} | ~${approxPerMeal + 50} kcal |
| 🍎 Evening Snack (4–5 PM) | ${day.snack} | ~${Math.round(approxPerMeal * 0.5)} kcal |
| 🌙 Dinner (7–8 PM) | ${day.dinner} | ~${approxPerMeal - 100} kcal |
`).join('\n')}
> 💡 **Kerala Tip:** Use coconut oil in moderation (1–2 tsp/day). Coconut is healthy but calorie-dense. Prefer steaming and boiling over frying.`;
}

const vegMeals = [
  { name: 'Monday', breakfast: 'Oats upma with vegetables + 1 glass milk', lunch: 'Brown rice + Sambar + Beetroot thoran + Curd', snack: 'Banana + Handful groundnuts', dinner: 'Roti + Dal + Spinach sabzi' },
  { name: 'Tuesday', breakfast: 'Idli (3) + Sambar + Coconut chutney', lunch: 'Rice + Rajma curry + Cucumber raita', snack: 'Sprouts chaat with lemon', dinner: 'Oats khichdi + Curd' },
  { name: 'Wednesday', breakfast: 'Poha with peas and peanuts + 1 glass buttermilk', lunch: 'Rice + Avial + Papad + Curd', snack: 'Apple + Paneer cube (50g)', dinner: 'Chapati + Chana masala + Salad' },
  { name: 'Thursday', breakfast: 'Whole wheat dosa + Sambar + Tomato chutney', lunch: 'Rice + Dal tadka + Mixed vegetable curry', snack: 'Papaya (1 cup) + Groundnuts', dinner: 'Rice + Palak paneer + Raita' },
  { name: 'Friday', breakfast: 'Vegetable upma + 1 boiled egg alt: Tofu scramble', lunch: 'Rice + Fish curry alt: Tofu curry + Thoran', snack: 'Banana + Milk (200ml)', dinner: 'Roti + Lentil soup + Salad' },
  { name: 'Saturday', breakfast: 'Puttu (2 pieces) + Kadala curry + Banana', lunch: 'Rice + Olan + Dal + Pickle', snack: 'Fruits salad with chaat masala', dinner: 'Upma + Sambar + Curd' },
  { name: 'Sunday', breakfast: 'Egg-free pancakes with honey alt: Banana smoothie + Toast', lunch: 'Kerala sadya-style: Rice + 4 curries + Payasam (small)', snack: 'Roasted chana + Lemon water', dinner: 'Khichdi + Curd + Papad' },
];

const eggMeals = [
  { name: 'Monday', breakfast: '3 boiled eggs + Oats porridge + Banana', lunch: 'Rice + Sambar + Egg curry + Thoran', snack: 'Boiled egg + Apple', dinner: 'Roti + Dal + Spinach stir-fry' },
  { name: 'Tuesday', breakfast: 'Egg dosa (2) + Sambar + Chutney', lunch: 'Brown rice + Egg curry + Beetroot thoran + Curd', snack: 'Sprouts + Lemon water', dinner: 'Oats khichdi + Boiled egg + Raita' },
  { name: 'Wednesday', breakfast: 'Omelette (3 eggs) + Whole wheat toast + Milk', lunch: 'Rice + Avial + Egg roast + Curd', snack: 'Banana + Groundnuts', dinner: 'Chapati + Chana masala + Egg bhurji' },
  { name: 'Thursday', breakfast: 'Egg fried rice (brown) + Green tea', lunch: 'Rice + Dal + Egg curry + Salad', snack: 'Papaya + Boiled egg', dinner: 'Roti + Palak paneer + Curd' },
  { name: 'Friday', breakfast: 'Scrambled eggs (3) + Poha + Buttermilk', lunch: 'Rice + Sambar + Egg masala + Pickle', snack: 'Fruits + Milk', dinner: 'Chapati + Lentil soup + Salad' },
  { name: 'Saturday', breakfast: 'Puttu + Kadala curry + 2 boiled eggs', lunch: 'Rice + Olan + Egg roast + Dal', snack: 'Boiled egg + Guava', dinner: 'Egg upma + Curd + Papad' },
  { name: 'Sunday', breakfast: 'Masala omelette + Brown toast + Juice', lunch: 'Rice + Egg curry + 4 vegetable sides', snack: 'Roasted chana + Lemon water', dinner: 'Khichdi + Boiled egg + Raita' },
];

const nonVegMeals = [
  { name: 'Monday', breakfast: '3 boiled eggs + Oats porridge + Banana', lunch: 'Brown rice + Kerala fish curry + Thoran + Curd', snack: 'Boiled egg + Apple', dinner: 'Roti + Dal + Chicken tikka (150g)' },
  { name: 'Tuesday', breakfast: 'Egg dosa (2) + Sambar + Chicken keema filling', lunch: 'Rice + Chicken stew + Beetroot thoran', snack: 'Sprouts + Boiled egg', dinner: 'Oats khichdi + Grilled fish (100g)' },
  { name: 'Wednesday', breakfast: 'Omelette (3 eggs) + Whole wheat toast + Milk', lunch: 'Rice + Karimeen (Pearl spot) curry + Avial', snack: 'Banana + Groundnuts', dinner: 'Chapati + Chicken curry + Salad' },
  { name: 'Thursday', breakfast: 'Egg fried rice + Green tea + Boiled egg', lunch: 'Rice + Dal + Sardines (mathi) masala + Raita', snack: 'Papaya + Boiled egg', dinner: 'Roti + Chicken soup + Vegetables' },
  { name: 'Friday', breakfast: 'Scrambled eggs + Poha + Buttermilk', lunch: 'Rice + Prawn curry + Sambar + Thoran', snack: 'Fruits + Milk', dinner: 'Chapati + Dal + Grilled chicken (150g)' },
  { name: 'Saturday', breakfast: 'Puttu + Kadala curry + 2 boiled eggs', lunch: 'Rice + Kerala chicken roast + Olan + Dal', snack: 'Boiled egg + Guava', dinner: 'Egg upma + Fish fry (1 piece) + Curd' },
  { name: 'Sunday', breakfast: 'Appam (3) + Chicken stew + Boiled egg', lunch: 'Rice + Full Kerala feast: Fish, Chicken, Sambhar, 3 vegetable sides', snack: 'Roasted chana + Lemon water', dinner: 'Chapati + Egg curry + Salad' },
];

function buildWorkoutPlan(data: FitnessFormData): string {
  const days = parseInt(data.workoutDays) || 4;
  const isGym = data.workoutLocation === 'gym' || data.workoutLocation === 'both';
  const isBeginner = data.experienceLevel === 'beginner';

  const splits: Record<number, string[]> = {
    3: ['Push (Chest, Shoulders, Triceps)', 'Pull (Back, Biceps)', 'Legs + Core'],
    4: ['Chest + Triceps', 'Back + Biceps', 'Legs + Glutes', 'Shoulders + Core'],
    5: ['Chest', 'Back', 'Legs', 'Shoulders + Triceps', 'Arms + Core'],
    6: ['Chest', 'Back', 'Legs', 'Shoulders', 'Arms', 'Core + Cardio'],
  };

  const split = splits[Math.min(days, 6)] || splits[4];
  const restDays = 7 - days;

  return `## 6. Weekly Workout Split (${days} days/week)

> **Location:** ${data.workoutLocation} | **Experience:** ${data.experienceLevel} | **Duration:** ~${data.workoutDuration} min/session

### Training Schedule

| Day | Focus | Type |
|-----|-------|------|
${split.map((s, i) => `| Day ${i + 1} | ${s} | Strength + Hypertrophy |`).join('\n')}
${Array(restDays).fill(0).map((_, i) => `| Day ${split.length + i + 1} | Rest / Active Recovery | Walk, Yoga, Stretching |`).join('\n')}

---

## 7. Exercise Details

### Day 1: ${split[0]}

| Exercise | Sets | Reps | Rest | Notes |
|----------|------|------|------|-------|
| ${isGym ? 'Barbell Bench Press' : 'Push-Ups'} | 4 | ${isBeginner ? '8–10' : '6–8'} | 90s | ${isBeginner ? 'Use light weight, focus on form' : 'Progressive overload'} |
| ${isGym ? 'Incline Dumbbell Press' : 'Wide Push-Ups'} | 3 | 10–12 | 60s | Mind-muscle connection |
| ${isGym ? 'Cable Flyes' : 'Diamond Push-Ups'} | 3 | 12–15 | 60s | Feel the stretch at bottom |
| ${isGym ? 'Overhead Press' : 'Pike Push-Ups'} | 3 | 8–10 | 90s | Keep core tight |
| ${isGym ? 'Lateral Raises' : 'Arm Circles + Band Press'} | 3 | 12–15 | 45s | Light weight, feel the burn |
| ${isGym ? 'Tricep Pushdown' : 'Tricep Dips (chair)'} | 3 | 12–15 | 60s | Full range of motion |

### Day 2: ${split[1]}

| Exercise | Sets | Reps | Rest | Notes |
|----------|------|------|------|-------|
| ${isGym ? 'Deadlift' : 'Superman Hold'} | 4 | ${isBeginner ? '6–8' : '5–6'} | 2 min | ${isBeginner ? 'Learn form first — critical exercise' : 'Belt optional'} |
| ${isGym ? 'Bent-Over Row' : 'Inverted Row (table)'} | 4 | 8–10 | 90s | Pull elbows back, not up |
| ${isGym ? 'Lat Pulldown' : 'Door Frame Pull / Resistance Band'} | 3 | 10–12 | 60s | Full stretch at top |
| ${isGym ? 'Seated Row' : 'Towel Row'} | 3 | 12–15 | 60s | Squeeze shoulder blades |
| ${isGym ? 'Barbell Curl' : 'Resistance Band Curl'} | 3 | 12–15 | 45s | No swinging |
| ${isGym ? 'Hammer Curl' : 'Neutral Grip Curl'} | 3 | 12–15 | 45s | Builds brachialis |

### Day 3: ${split[2]}

| Exercise | Sets | Reps | Rest | Notes |
|----------|------|------|------|-------|
| ${isGym ? 'Barbell Squat' : 'Bodyweight Squat / Goblet Squat'} | 4 | ${isBeginner ? '8–10' : '6–8'} | 2 min | Depth = parallel or below |
| ${isGym ? 'Romanian Deadlift' : 'Single Leg Hip Hinge'} | 3 | 10–12 | 90s | Feel hamstring stretch |
| ${isGym ? 'Leg Press' : 'Bulgarian Split Squat'} | 3 | 12–15 | 90s | Full range |
| ${isGym ? 'Leg Curl' : 'Glute Bridge'} | 3 | 12–15 | 60s | Slow negative |
| ${isGym ? 'Calf Raise' : 'Standing Calf Raise'} | 4 | 15–20 | 45s | Hold at top |
| Plank | 3 | 30–60s | 60s | Keep hips level |

${split.length > 3 ? `### Remaining Days: ${split.slice(3).join(', ')}
> Follow the same structure — 5–6 exercises, 3–4 sets, 8–15 reps. ${isBeginner ? 'Focus on form over weight for your first 4 weeks.' : 'Push intensity — progressive overload is your goal.'}` : ''}

**Progressive Overload Rule:** Increase weight by 1–2.5 kg when you can complete all sets at the top of the rep range for 2 consecutive sessions.`;
}
