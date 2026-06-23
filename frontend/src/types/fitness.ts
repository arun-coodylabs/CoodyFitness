export type Goal =
  | 'weight_loss'
  | 'fat_loss'
  | 'weight_gain'
  | 'muscle_gain'
  | 'body_recomposition';

export type Gender = 'male' | 'female' | 'other';

export type ActivityLevel =
  | 'sedentary'
  | 'lightly_active'
  | 'moderately_active'
  | 'very_active'
  | 'extremely_active';

export type ExperienceLevel = 'beginner' | 'intermediate' | 'advanced';

export type WorkoutLocation = 'gym' | 'home' | 'both';

export type DietType = 'veg' | 'non_veg' | 'eggetarian';

export type StressLevel = 'low' | 'moderate' | 'high' | 'very_high';

export type Budget = 'low' | 'medium' | 'high';

export interface FitnessFormData {
  name: string;
  goal: Goal | '';
  gender: Gender | '';
  age: string;
  heightCm: string;
  weightKg: string;
  targetWeightKg: string;
  bodyFatPercentage: string;
  waistCm: string;
  activityLevel: ActivityLevel | '';
  experienceLevel: ExperienceLevel | '';
  workoutLocation: WorkoutLocation | '';
  workoutDays: string;
  workoutDuration: string;
  dailySteps: string;
  dietType: DietType | '';
  foodPreferences: string;
  foodAvoid: string;
  allergies: string;
  medicalConditions: string;
  injuries: string;
  budget: Budget | '';
  state: string;
  city: string;
  sleepHours: string;
  stressLevel: StressLevel | '';
}

export interface FitnessPlan {
  rawMarkdown: string;
  generatedAt: Date;
}
