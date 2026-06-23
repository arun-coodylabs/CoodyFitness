import { useState } from 'react';
import type { FormEvent } from 'react';
import type { FitnessFormData } from '../types/fitness';
import {
  Target, User, Dumbbell, Utensils,
  MapPin, Moon, ChevronRight, ChevronDown, AlertCircle
} from 'lucide-react';

interface FitnessFormProps {
  onSubmit: (data: FitnessFormData) => void;
  isLoading: boolean;
}

const initialFormData: FitnessFormData = {
  name: '',
  goal: '',
  gender: '',
  age: '',
  heightCm: '',
  weightKg: '',
  targetWeightKg: '',
  bodyFatPercentage: '',
  waistCm: '',
  activityLevel: '',
  experienceLevel: '',
  workoutLocation: '',
  workoutDays: '4',
  workoutDuration: '45',
  dailySteps: '8000',
  dietType: '',
  foodPreferences: '',
  foodAvoid: '',
  allergies: '',
  medicalConditions: '',
  injuries: '',
  budget: '',
  state: '',
  city: '',
  sleepHours: '7',
  stressLevel: '',
};

const GOALS = [
  { value: 'weight_loss', label: 'Weight Loss', emoji: '⚖️', desc: 'Reduce overall body weight' },
  { value: 'fat_loss', label: 'Fat Loss', emoji: '🔥', desc: 'Lose fat, preserve muscle' },
  { value: 'weight_gain', label: 'Weight Gain', emoji: '📈', desc: 'Increase body weight healthily' },
  { value: 'muscle_gain', label: 'Muscle Gain', emoji: '💪', desc: 'Build lean muscle mass' },
  { value: 'body_recomposition', label: 'Body Recomp', emoji: '🔄', desc: 'Lose fat & gain muscle' },
];

const KERALA_STATES = [
  'Kerala', 'Tamil Nadu', 'Karnataka', 'Andhra Pradesh', 'Telangana',
  'Maharashtra', 'Delhi', 'Goa', 'Gujarat', 'Rajasthan',
  'Uttar Pradesh', 'West Bengal', 'Madhya Pradesh', 'Odisha',
  'Jharkhand', 'Bihar', 'Punjab', 'Haryana', 'Himachal Pradesh',
  'Uttarakhand', 'Assam', 'Meghalaya', 'Other',
];

type SectionKey = 'goals' | 'body' | 'training' | 'nutrition' | 'health' | 'lifestyle';

interface Section {
  id: SectionKey;
  title: string;
  subtitle: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
}

const sections: Section[] = [
  { id: 'goals', title: 'Your Goal', subtitle: 'What do you want to achieve?', icon: Target },
  { id: 'body', title: 'Body Details', subtitle: 'Your current measurements', icon: User },
  { id: 'training', title: 'Training Setup', subtitle: 'Your workout preferences', icon: Dumbbell },
  { id: 'nutrition', title: 'Nutrition & Diet', subtitle: 'Your food preferences', icon: Utensils },
  { id: 'health', title: 'Health Profile', subtitle: 'Medical info & injuries', icon: AlertCircle },
  { id: 'lifestyle', title: 'Lifestyle & Location', subtitle: 'Daily habits and location', icon: MapPin },
];

function SectionHeader({ section, isOpen, onToggle }: { section: Section; isOpen: boolean; onToggle: () => void }) {
  const Icon = section.icon;
  return (
    <button
      type="button"
      onClick={onToggle}
      className="w-full flex items-center justify-between p-5 text-left group"
    >
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-xl bg-emerald-100 flex items-center justify-center group-hover:bg-emerald-200 transition-colors">
          <Icon size={18} className="text-emerald-700" />
        </div>
        <div>
          <div className="font-semibold text-gray-900">{section.title}</div>
          <div className="text-xs text-gray-500">{section.subtitle}</div>
        </div>
      </div>
      <ChevronDown
        size={18}
        className={`text-gray-400 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
      />
    </button>
  );
}

function FieldLabel({ label, required, hint }: { label: string; required?: boolean; hint?: string }) {
  return (
    <label className="block text-sm font-medium text-gray-700 mb-1">
      {label}
      {required && <span className="text-red-500 ml-1">*</span>}
      {hint && <span className="text-gray-400 font-normal ml-1">({hint})</span>}
    </label>
  );
}

const inputCls = "w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-white text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all placeholder-gray-400";
const selectCls = `${inputCls} cursor-pointer`;

export default function FitnessForm({ onSubmit, isLoading }: FitnessFormProps) {
  const [formData, setFormData] = useState<FitnessFormData>(initialFormData);
  const [errors, setErrors] = useState<Partial<Record<keyof FitnessFormData, string>>>({});
  const [openSections, setOpenSections] = useState<Record<SectionKey, boolean>>({
    goals: true, body: true, training: false, nutrition: false, health: false, lifestyle: false,
  });

  const toggleSection = (id: SectionKey) => {
    setOpenSections(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const update = (field: keyof FitnessFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: '' }));
  };

  const validate = (): boolean => {
    const required: (keyof FitnessFormData)[] = [
      'name', 'goal', 'gender', 'age', 'heightCm', 'weightKg', 'targetWeightKg',
      'activityLevel', 'experienceLevel', 'workoutLocation', 'dietType',
      'budget', 'state', 'stressLevel',
    ];
    const newErrors: Partial<Record<keyof FitnessFormData, string>> = {};
    required.forEach(field => {
      if (!formData[field]) newErrors[field] = 'This field is required';
    });
    if (formData.age && (parseInt(formData.age) < 13 || parseInt(formData.age) > 90)) {
      newErrors.age = 'Age must be between 13 and 90';
    }
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) {
      setOpenSections({ goals: true, body: true, training: true, nutrition: true, health: true, lifestyle: true });
    }
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (validate()) onSubmit(formData);
  };

  const err = (field: keyof FitnessFormData) =>
    errors[field] ? <p className="text-red-500 text-xs mt-1">{errors[field]}</p> : null;

  return (
    <form onSubmit={handleSubmit} noValidate className="max-w-3xl mx-auto px-4 py-10">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-extrabold text-gray-900 mb-1">Tell Us About Yourself</h2>
        <p className="text-gray-500 text-sm">Fill in your details to get a 100% personalized fitness plan</p>
      </div>

      <div className="space-y-4">

        {/* Name */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm px-5 py-4">
          <FieldLabel label="Your Name" required />
          <input
            type="text"
            value={formData.name}
            onChange={e => update('name', e.target.value)}
            placeholder="e.g. Satheesh p"
            className={inputCls}
            autoComplete="name"
          />
          {err('name')}
        </div>

        {/* SECTION: Goals */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <SectionHeader section={sections[0]} isOpen={openSections.goals} onToggle={() => toggleSection('goals')} />
          {openSections.goals && (
            <div className="px-5 pb-5 space-y-5">
              {/* Goal */}
              <div>
                <FieldLabel label="Fitness Goal" required />
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 mt-1">
                  {GOALS.map(g => (
                    <button
                      type="button"
                      key={g.value}
                      onClick={() => update('goal', g.value)}
                      className={`flex flex-col items-center p-3 rounded-xl border-2 text-center transition-all text-sm ${
                        formData.goal === g.value
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-800'
                          : 'border-gray-200 bg-white text-gray-700 hover:border-emerald-300'
                      }`}
                    >
                      <span className="text-xl mb-1">{g.emoji}</span>
                      <span className="font-semibold text-xs">{g.label}</span>
                      <span className="text-xs text-gray-400 mt-0.5 leading-tight">{g.desc}</span>
                    </button>
                  ))}
                </div>
                {err('goal')}
              </div>

              {/* Gender */}
              <div>
                <FieldLabel label="Gender" required />
                <div className="flex gap-3">
                  {[{ value: 'male', label: '♂ Male' }, { value: 'female', label: '♀ Female' }, { value: 'other', label: '⚧ Other' }].map(g => (
                    <button
                      type="button"
                      key={g.value}
                      onClick={() => update('gender', g.value)}
                      className={`flex-1 py-2.5 rounded-xl border-2 text-sm font-medium transition-all ${
                        formData.gender === g.value
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-800'
                          : 'border-gray-200 text-gray-700 hover:border-emerald-300'
                      }`}
                    >
                      {g.label}
                    </button>
                  ))}
                </div>
                {err('gender')}
              </div>
            </div>
          )}
        </div>

        {/* SECTION: Body Details */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <SectionHeader section={sections[1]} isOpen={openSections.body} onToggle={() => toggleSection('body')} />
          {openSections.body && (
            <div className="px-5 pb-5 space-y-4">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                <div>
                  <FieldLabel label="Age" required hint="years" />
                  <input type="number" value={formData.age} onChange={e => update('age', e.target.value)} placeholder="25" min="13" max="90" className={inputCls} />
                  {err('age')}
                </div>
                <div>
                  <FieldLabel label="Height" required hint="cm" />
                  <input type="number" value={formData.heightCm} onChange={e => update('heightCm', e.target.value)} placeholder="170" min="100" max="250" className={inputCls} />
                  {err('heightCm')}
                </div>
                <div>
                  <FieldLabel label="Current Weight" required hint="kg" />
                  <input type="number" value={formData.weightKg} onChange={e => update('weightKg', e.target.value)} placeholder="70" min="30" max="300" className={inputCls} />
                  {err('weightKg')}
                </div>
                <div>
                  <FieldLabel label="Target Weight" required hint="kg" />
                  <input type="number" value={formData.targetWeightKg} onChange={e => update('targetWeightKg', e.target.value)} placeholder="65" min="30" max="300" className={inputCls} />
                  {err('targetWeightKg')}
                </div>
                <div>
                  <FieldLabel label="Body Fat %" hint="optional" />
                  <input type="number" value={formData.bodyFatPercentage} onChange={e => update('bodyFatPercentage', e.target.value)} placeholder="20" min="3" max="60" className={inputCls} />
                </div>
                <div>
                  <FieldLabel label="Waist Size" hint="cm, optional" />
                  <input type="number" value={formData.waistCm} onChange={e => update('waistCm', e.target.value)} placeholder="85" min="40" max="200" className={inputCls} />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* SECTION: Training */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <SectionHeader section={sections[2]} isOpen={openSections.training} onToggle={() => toggleSection('training')} />
          {openSections.training && (
            <div className="px-5 pb-5 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <FieldLabel label="Activity Level" required />
                  <select value={formData.activityLevel} onChange={e => update('activityLevel', e.target.value)} className={selectCls}>
                    <option value="">Select activity level</option>
                    <option value="sedentary">Sedentary (desk job, no exercise)</option>
                    <option value="lightly_active">Lightly Active (1–3 days/week)</option>
                    <option value="moderately_active">Moderately Active (3–5 days/week)</option>
                    <option value="very_active">Very Active (6–7 days/week)</option>
                    <option value="extremely_active">Extremely Active (twice/day)</option>
                  </select>
                  {err('activityLevel')}
                </div>
                <div>
                  <FieldLabel label="Experience Level" required />
                  <select value={formData.experienceLevel} onChange={e => update('experienceLevel', e.target.value)} className={selectCls}>
                    <option value="">Select experience</option>
                    <option value="beginner">Beginner (0–6 months)</option>
                    <option value="intermediate">Intermediate (6 months – 2 years)</option>
                    <option value="advanced">Advanced (2+ years)</option>
                  </select>
                  {err('experienceLevel')}
                </div>
              </div>

              <div>
                <FieldLabel label="Workout Location" required />
                <div className="flex gap-3">
                  {[{ value: 'gym', label: '🏋️ Gym' }, { value: 'home', label: '🏠 Home' }, { value: 'both', label: '🔄 Both' }].map(loc => (
                    <button
                      type="button"
                      key={loc.value}
                      onClick={() => update('workoutLocation', loc.value)}
                      className={`flex-1 py-2.5 rounded-xl border-2 text-sm font-medium transition-all ${
                        formData.workoutLocation === loc.value
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-800'
                          : 'border-gray-200 text-gray-700 hover:border-emerald-300'
                      }`}
                    >
                      {loc.label}
                    </button>
                  ))}
                </div>
                {err('workoutLocation')}
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                <div>
                  <FieldLabel label="Workout Days/Week" />
                  <select value={formData.workoutDays} onChange={e => update('workoutDays', e.target.value)} className={selectCls}>
                    {[3, 4, 5, 6].map(d => <option key={d} value={d}>{d} days/week</option>)}
                  </select>
                </div>
                <div>
                  <FieldLabel label="Session Duration" hint="mins" />
                  <select value={formData.workoutDuration} onChange={e => update('workoutDuration', e.target.value)} className={selectCls}>
                    <option value="30">30 minutes</option>
                    <option value="45">45 minutes</option>
                    <option value="60">60 minutes</option>
                    <option value="75">75 minutes</option>
                    <option value="90">90 minutes</option>
                  </select>
                </div>
                <div>
                  <FieldLabel label="Daily Steps" />
                  <select value={formData.dailySteps} onChange={e => update('dailySteps', e.target.value)} className={selectCls}>
                    <option value="2000">Under 3,000</option>
                    <option value="5000">3,000–6,000</option>
                    <option value="8000">6,000–10,000</option>
                    <option value="12000">10,000+</option>
                  </select>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* SECTION: Nutrition */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <SectionHeader section={sections[3]} isOpen={openSections.nutrition} onToggle={() => toggleSection('nutrition')} />
          {openSections.nutrition && (
            <div className="px-5 pb-5 space-y-4">
              <div>
                <FieldLabel label="Diet Type" required />
                <div className="flex gap-3">
                  {[
                    { value: 'veg', label: '🌱 Vegetarian' },
                    { value: 'non_veg', label: '🍗 Non-Veg' },
                    { value: 'eggetarian', label: '🥚 Eggetarian' },
                  ].map(d => (
                    <button
                      type="button"
                      key={d.value}
                      onClick={() => update('dietType', d.value)}
                      className={`flex-1 py-2.5 rounded-xl border-2 text-sm font-medium transition-all ${
                        formData.dietType === d.value
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-800'
                          : 'border-gray-200 text-gray-700 hover:border-emerald-300'
                      }`}
                    >
                      {d.label}
                    </button>
                  ))}
                </div>
                {err('dietType')}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <FieldLabel label="Preferred Foods" hint="optional" />
                  <textarea
                    value={formData.foodPreferences}
                    onChange={e => update('foodPreferences', e.target.value)}
                    placeholder="e.g., rice, fish curry, banana, coconut dishes..."
                    rows={3}
                    className={`${inputCls} resize-none`}
                  />
                </div>
                <div>
                  <FieldLabel label="Foods to Avoid" hint="optional" />
                  <textarea
                    value={formData.foodAvoid}
                    onChange={e => update('foodAvoid', e.target.value)}
                    placeholder="e.g., spicy food, dairy, fried items..."
                    rows={3}
                    className={`${inputCls} resize-none`}
                  />
                </div>
              </div>

              <div>
                <FieldLabel label="Food Allergies" hint="optional" />
                <input
                  type="text"
                  value={formData.allergies}
                  onChange={e => update('allergies', e.target.value)}
                  placeholder="e.g., peanuts, gluten, shellfish..."
                  className={inputCls}
                />
              </div>

              <div>
                <FieldLabel label="Monthly Budget for Food" required />
                <div className="flex gap-3">
                  {[
                    { value: 'low', label: '💰 Low', desc: 'Under ₹2,000' },
                    { value: 'medium', label: '💰💰 Medium', desc: '₹2,000–5,000' },
                    { value: 'high', label: '💰💰💰 High', desc: '₹5,000+' },
                  ].map(b => (
                    <button
                      type="button"
                      key={b.value}
                      onClick={() => update('budget', b.value)}
                      className={`flex-1 py-2 rounded-xl border-2 text-xs font-medium transition-all flex flex-col items-center gap-0.5 ${
                        formData.budget === b.value
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-800'
                          : 'border-gray-200 text-gray-700 hover:border-emerald-300'
                      }`}
                    >
                      <span>{b.label}</span>
                      <span className="text-gray-400 font-normal">{b.desc}</span>
                    </button>
                  ))}
                </div>
                {err('budget')}
              </div>
            </div>
          )}
        </div>

        {/* SECTION: Health Profile */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <SectionHeader section={sections[4]} isOpen={openSections.health} onToggle={() => toggleSection('health')} />
          {openSections.health && (
            <div className="px-5 pb-5 space-y-4">
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-xs text-amber-800 flex gap-2">
                <AlertCircle size={14} className="mt-0.5 shrink-0 text-amber-600" />
                This information helps personalize your plan. Always consult your doctor before starting any fitness program.
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <FieldLabel label="Medical Conditions" hint="optional" />
                  <textarea
                    value={formData.medicalConditions}
                    onChange={e => update('medicalConditions', e.target.value)}
                    placeholder="e.g., diabetes, hypertension, thyroid..."
                    rows={3}
                    className={`${inputCls} resize-none`}
                  />
                </div>
                <div>
                  <FieldLabel label="Injuries or Physical Limitations" hint="optional" />
                  <textarea
                    value={formData.injuries}
                    onChange={e => update('injuries', e.target.value)}
                    placeholder="e.g., knee pain, lower back injury, shoulder issues..."
                    rows={3}
                    className={`${inputCls} resize-none`}
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* SECTION: Lifestyle */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <SectionHeader section={sections[5]} isOpen={openSections.lifestyle} onToggle={() => toggleSection('lifestyle')} />
          {openSections.lifestyle && (
            <div className="px-5 pb-5 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <FieldLabel label="State" required />
                  <select value={formData.state} onChange={e => update('state', e.target.value)} className={selectCls}>
                    <option value="">Select state</option>
                    {KERALA_STATES.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                  {err('state')}
                </div>
                <div>
                  <FieldLabel label="City / Town" />
                  <input type="text" value={formData.city} onChange={e => update('city', e.target.value)} placeholder="e.g., Kochi, Thiruvananthapuram..." className={inputCls} />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <FieldLabel label="Sleep Hours/Night" />
                  <div className="flex items-center gap-3">
                    <input
                      type="range"
                      min="4"
                      max="10"
                      step="0.5"
                      value={formData.sleepHours}
                      onChange={e => update('sleepHours', e.target.value)}
                      className="flex-1 accent-emerald-600"
                    />
                    <span className="text-sm font-bold text-emerald-700 w-12 text-center bg-emerald-50 rounded-lg py-1">
                      {formData.sleepHours}h
                    </span>
                  </div>
                </div>
                <div>
                  <FieldLabel label="Stress Level" required />
                  <select value={formData.stressLevel} onChange={e => update('stressLevel', e.target.value)} className={selectCls}>
                    <option value="">Select stress level</option>
                    <option value="low">Low — generally relaxed</option>
                    <option value="moderate">Moderate — occasional stress</option>
                    <option value="high">High — frequently stressed</option>
                    <option value="very_high">Very High — constant stress</option>
                  </select>
                  {err('stressLevel')}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Submit */}
      <div className="mt-8">
        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold py-4 rounded-2xl text-base flex items-center justify-center gap-2 shadow-lg shadow-emerald-200 transition-all"
        >
          {isLoading ? (
            <>
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              Generating Your Plan...
            </>
          ) : (
            <>
              Generate My Fitness Plan
              <ChevronRight size={18} />
            </>
          )}
        </button>
        <p className="text-center text-xs text-gray-400 mt-3">
          <Moon size={12} className="inline mr-1" />
          Free to use • No account required • 100% personalized
        </p>
      </div>
    </form>
  );
}
