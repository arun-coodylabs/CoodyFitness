import mongoose from 'mongoose';
import openai from '../config/openai.js';
import FitnessData from '../models/FitnessData.js';
import { buildFitnessPrompt } from '../utils/buildFitnessPrompt.js';

const REQUIRED_FIELDS = [
  'name', 'goal', 'gender', 'age', 'height_cm', 'weight_kg', 'target_weight_kg',
  'activity_level', 'experience_level', 'workout_location', 'diet_type',
  'budget', 'state', 'stress_level',
];

// POST /api/fitness/generate
export const generatePlan = async (req, res, next) => {
  try {
    // Validate required fields
    const missing = REQUIRED_FIELDS.filter((f) => !req.body[f]);
    if (missing.length > 0) {
      return res.status(400).json({
        success: false,
        message: `Missing required fields: ${missing.join(', ')}`,
      });
    }

    const formData = {
      name: req.body.name,
      goal: req.body.goal,
      gender: req.body.gender,
      age: Number(req.body.age),
      height_cm: Number(req.body.height_cm || req.body.heightCm),
      weight_kg: Number(req.body.weight_kg || req.body.weightKg),
      target_weight_kg: Number(req.body.target_weight_kg || req.body.targetWeightKg),
      body_fat_percentage: req.body.body_fat_percentage || req.body.bodyFatPercentage
        ? Number(req.body.body_fat_percentage || req.body.bodyFatPercentage)
        : null,
      waist_cm: req.body.waist_cm || req.body.waistCm
        ? Number(req.body.waist_cm || req.body.waistCm)
        : null,
      activity_level: req.body.activity_level || req.body.activityLevel,
      experience_level: req.body.experience_level || req.body.experienceLevel,
      workout_location: req.body.workout_location || req.body.workoutLocation,
      workout_days: Number(req.body.workout_days || req.body.workoutDays),
      workout_duration: Number(req.body.workout_duration || req.body.workoutDuration),
      daily_steps: Number(req.body.daily_steps || req.body.dailySteps),
      diet_type: req.body.diet_type || req.body.dietType,
      food_preferences: req.body.food_preferences || req.body.foodPreferences || '',
      food_avoid: req.body.food_avoid || req.body.foodAvoid || '',
      allergies: req.body.allergies || '',
      medical_conditions: req.body.medical_conditions || req.body.medicalConditions || '',
      injuries: req.body.injuries || '',
      budget: req.body.budget,
      state: req.body.state,
      city: req.body.city || '',
      sleep_hours: Number(req.body.sleep_hours || req.body.sleepHours),
      stress_level: req.body.stress_level || req.body.stressLevel,
    };

    const prompt = buildFitnessPrompt(formData);
    const model = process.env.OPENAI_MODEL || 'gpt-4.1-mini';

    console.log('[OpenAI] Starting request — model:', model);
    console.log('[OpenAI] Prompt length (chars):', prompt.length);
    console.time('[OpenAI] response_time');

    let aiResponse;
    try {
      aiResponse = await openai.responses.create({
        model,
        input: prompt,
        max_output_tokens: 3500,
      });
    } catch (openaiErr) {
      console.timeEnd('[OpenAI] response_time');
      console.error('[OpenAI] Raw error:', openaiErr);
      console.error('[OpenAI] Error code:', openaiErr.code);
      console.error('[OpenAI] Error status:', openaiErr.status);
      console.error('[OpenAI] Error message:', openaiErr.message);

      if (openaiErr.code === 'ERR_STREAM_PREMATURE_CLOSE') {
        return res.status(502).json({
          success: false,
          message: 'OpenAI response was interrupted. Please try again.',
        });
      }
      return res.status(502).json({
        success: false,
        message: 'OpenAI API error: ' + openaiErr.message,
      });
    }

    console.timeEnd('[OpenAI] response_time');
    console.log('[OpenAI] Response received');
    console.log('[OpenAI] output_text length:', aiResponse.output_text?.length);

    const llmResponse = aiResponse.output_text;

    if (!llmResponse) {
      console.error('[OpenAI] output_text is empty. Full response:', JSON.stringify(aiResponse, null, 2));
      return res.status(502).json({ success: false, message: 'OpenAI returned an empty response.' });
    }

    // Persist to MongoDB
    console.log('[MongoDB] Saving to fitness_data...');
    const saved = await FitnessData.create({ formData, prompt, llmResponse, model });
    console.log('[MongoDB] Saved document id:', saved._id);

    res.status(201).json({
      success: true,
      data: saved,
    });
  } catch (err) {
    console.error('[generatePlan] Unexpected error:', err);
    next(err);
  }
};

// GET /api/fitness/history
export const getHistory = async (_req, res, next) => {
  try {
    const plans = await FitnessData.find()
      .sort({ createdAt: -1 })
      .limit(20)
      .select('-prompt'); // exclude large prompt field from list view

    res.json({ success: true, count: plans.length, data: plans });
  } catch (err) {
    next(err);
  }
};

// GET /api/fitness/:id
export const getPlanById = async (req, res, next) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ success: false, message: 'Invalid document ID' });
    }

    const plan = await FitnessData.findById(req.params.id);
    if (!plan) {
      return res.status(404).json({ success: false, message: 'Plan not found' });
    }

    res.json({ success: true, data: plan });
  } catch (err) {
    next(err);
  }
};
