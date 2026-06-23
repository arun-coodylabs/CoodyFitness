import { Brain, Dumbbell, Salad, LineChart } from 'lucide-react';
import { useEffect, useState } from 'react';

const steps = [
  { icon: Brain, text: 'Analyzing your body metrics and goals...' },
  { icon: Salad, text: 'Building your Kerala meal plan...' },
  { icon: Dumbbell, text: 'Designing your workout split...' },
  { icon: LineChart, text: 'Calculating calorie and macro targets...' },
];

export default function LoadingState() {
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStep(prev => (prev + 1) % steps.length);
    }, 1200);
    return () => clearInterval(interval);
  }, []);

  const { icon: Icon, text } = steps[currentStep];

  return (
    <div className="flex flex-col items-center justify-center py-20 px-4">
      {/* Animated ring */}
      <div className="relative mb-8">
        <div className="w-24 h-24 rounded-full border-4 border-emerald-100 border-t-emerald-600 animate-spin" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-14 h-14 rounded-full bg-gradient-to-br from-emerald-500 to-emerald-700 flex items-center justify-center shadow-lg">
            <Icon size={24} className="text-white" />
          </div>
        </div>
      </div>

      <h3 className="text-xl font-bold text-gray-800 mb-2">Generating Your Plan</h3>
      <p className="text-emerald-700 font-medium text-center max-w-xs transition-all duration-500">{text}</p>

      {/* Progress dots */}
      <div className="flex gap-2 mt-6">
        {steps.map((_, i) => (
          <div
            key={i}
            className={`h-2 rounded-full transition-all duration-300 ${
              i === currentStep ? 'w-6 bg-emerald-600' : 'w-2 bg-emerald-200'
            }`}
          />
        ))}
      </div>

      <p className="text-sm text-gray-400 mt-6">This takes a few seconds...</p>
    </div>
  );
}
