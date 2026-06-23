import { useState, useRef } from 'react';
import Hero from './components/Hero';
import FitnessForm from './components/FitnessForm';
import LoadingState from './components/LoadingState';
import ResultCard from './components/ResultCard';
import type { FitnessFormData, FitnessPlan } from './types/fitness';
import { Dumbbell, Mail, Globe, AlertTriangle } from 'lucide-react';

const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';

/** Map camelCase form fields to the snake_case API contract */
function toApiPayload(data: FitnessFormData): Record<string, unknown> {
  return {
    name: data.name,
    goal: data.goal,
    gender: data.gender,
    age: data.age,
    height_cm: data.heightCm,
    weight_kg: data.weightKg,
    target_weight_kg: data.targetWeightKg,
    body_fat_percentage: data.bodyFatPercentage || null,
    waist_cm: data.waistCm || null,
    activity_level: data.activityLevel,
    experience_level: data.experienceLevel,
    workout_location: data.workoutLocation,
    workout_days: data.workoutDays,
    workout_duration: data.workoutDuration,
    daily_steps: data.dailySteps,
    diet_type: data.dietType,
    food_preferences: data.foodPreferences,
    food_avoid: data.foodAvoid,
    allergies: data.allergies,
    medical_conditions: data.medicalConditions,
    injuries: data.injuries,
    budget: data.budget,
    state: data.state,
    city: data.city,
    sleep_hours: data.sleepHours,
    stress_level: data.stressLevel,
  };
}

export default function App() {
  const [isLoading, setIsLoading] = useState(false);
  const [plan, setPlan] = useState<FitnessPlan | null>(null);
  const [apiError, setApiError] = useState<string | null>(null);
  const resultRef = useRef<HTMLDivElement>(null);

  const handleFormSubmit = async (data: FitnessFormData) => {
    setIsLoading(true);
    setPlan(null);
    setApiError(null);

    try {
      const response = await fetch(`${API_BASE}/api/fitness/generate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(toApiPayload(data)),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Failed to generate plan. Please try again.');
      }

      setPlan({
        rawMarkdown: result.data.llmResponse,
        generatedAt: new Date(result.data.createdAt),
      });

      setTimeout(() => {
        resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Something went wrong.';
      setApiError(message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setPlan(null);
    setApiError(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Nav */}
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-sm border-b border-gray-100 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-600 to-emerald-800 flex items-center justify-center">
              <Dumbbell size={16} className="text-white" />
            </div>
            <span className="font-extrabold text-gray-900 text-lg tracking-tight">
              Coody<span className="text-emerald-600">Fitness</span>
            </span>
          </div>
          <div className="hidden sm:flex items-center gap-4 text-sm text-gray-500">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              AI Coach Active
            </span>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <Hero />

      {/* Main content */}
      <main>
        {!plan && !isLoading && (
          <>
            {/* API error banner */}
            {apiError && (
              <div className="max-w-3xl mx-auto px-4 pt-6">
                <div className="flex items-start gap-3 bg-red-50 border border-red-200 text-red-800 rounded-xl p-4 text-sm">
                  <AlertTriangle size={18} className="text-red-500 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold">Could not generate plan</p>
                    <p className="mt-0.5 text-red-600">{apiError}</p>
                  </div>
                </div>
              </div>
            )}
            <FitnessForm onSubmit={handleFormSubmit} isLoading={isLoading} />
          </>
        )}

        {isLoading && (
          <div className="max-w-3xl mx-auto px-4 py-10">
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm">
              <LoadingState />
            </div>
          </div>
        )}

        {plan && !isLoading && (
          <div ref={resultRef}>
            <ResultCard plan={plan} onReset={handleReset} />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-emerald-950 text-emerald-300 py-10 mt-16">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <div className="w-7 h-7 rounded-lg bg-emerald-800 flex items-center justify-center">
                  <Dumbbell size={14} className="text-emerald-300" />
                </div>
                <span className="font-extrabold text-white">CoodyFitness</span>
              </div>
              <p className="text-sm text-emerald-400 max-w-xs">
                AI-powered fitness coaching for Kerala &amp; India. Science-backed. Budget-friendly.
              </p>
            </div>
            <div className="text-center md:text-right">
              <div className="flex items-center justify-center md:justify-end gap-3 mb-3">
                <a href="#" className="w-8 h-8 rounded-full bg-emerald-900 flex items-center justify-center hover:bg-emerald-800 transition-colors">
                  <Globe size={14} />
                </a>
                <a href="#" className="w-8 h-8 rounded-full bg-emerald-900 flex items-center justify-center hover:bg-emerald-800 transition-colors">
                  <Mail size={14} />
                </a>
              </div>
              <p className="text-xs text-emerald-500">
                © 2026 CoodyFitness. For informational purposes only.<br />
                Not a substitute for professional medical advice.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
