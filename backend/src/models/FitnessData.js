import mongoose from 'mongoose';

const formDataSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    goal: { type: String, required: true },
    gender: { type: String, required: true },
    age: { type: Number, required: true },
    height_cm: { type: Number, required: true },
    weight_kg: { type: Number, required: true },
    target_weight_kg: { type: Number, required: true },
    body_fat_percentage: { type: Number, default: null },
    waist_cm: { type: Number, default: null },
    activity_level: { type: String, required: true },
    experience_level: { type: String, required: true },
    workout_location: { type: String, required: true },
    workout_days: { type: Number, required: true },
    workout_duration: { type: Number, required: true },
    daily_steps: { type: Number, required: true },
    diet_type: { type: String, required: true },
    food_preferences: { type: String, default: '' },
    food_avoid: { type: String, default: '' },
    allergies: { type: String, default: '' },
    medical_conditions: { type: String, default: '' },
    injuries: { type: String, default: '' },
    budget: { type: String, required: true },
    state: { type: String, required: true },
    city: { type: String, default: '' },
    sleep_hours: { type: Number, required: true },
    stress_level: { type: String, required: true },
  },
  { _id: false }
);

const fitnessDataSchema = new mongoose.Schema(
  {
    formData: { type: formDataSchema, required: true },
    prompt: { type: String, required: true },
    llmResponse: { type: String, required: true },
    model: { type: String, required: true },
  },
  {
    timestamps: true,
    collection: 'fitness_data',
  }
);

export default mongoose.model('FitnessData', fitnessDataSchema);
