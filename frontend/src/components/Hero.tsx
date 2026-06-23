import { Activity, Target, Zap } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-emerald-950 via-emerald-900 to-green-800 text-white">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-lime-400 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-400 rounded-full translate-x-1/2 translate-y-1/2 blur-3xl" />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 py-16 md:py-24">
        <div className="flex flex-col items-center text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 text-sm font-medium text-emerald-200 mb-6">
            <Zap size={14} className="text-lime-400" />
            AI-Powered Fitness Coach • Made for Kerala & India
          </div>

          {/* Headline */}
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight tracking-tight mb-4">
            Transform Your Body with
            <span className="block mt-1 text-transparent bg-clip-text bg-gradient-to-r from-lime-400 to-emerald-300">
              Science-Backed Precision
            </span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg md:text-xl text-emerald-200 max-w-2xl leading-relaxed mb-10">
            Get a personalized workout plan, Kerala-inspired meal plan, calorie targets, and expert fitness roadmap — completely tailored to your body, lifestyle, and goals.
          </p>

          {/* Feature pills */}
          <div className="flex flex-wrap justify-center gap-3 mb-10">
            {[
              { icon: Activity, text: 'Personalized Nutrition' },
              { icon: Target, text: 'Goal-Based Workouts' },
              { icon: Zap, text: 'Kerala Meal Plans' },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-2 bg-white/10 rounded-full px-4 py-2 text-sm font-medium text-emerald-100">
                <Icon size={15} className="text-lime-400" />
                {text}
              </div>
            ))}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6 md:gap-12">
            {[
              { value: '25+', label: 'Form Fields Analyzed' },
              { value: '13+', label: 'Plan Sections' },
              { value: '100%', label: 'Personalized' },
            ].map(({ value, label }) => (
              <div key={label} className="text-center">
                <div className="text-2xl md:text-3xl font-extrabold text-lime-400">{value}</div>
                <div className="text-xs md:text-sm text-emerald-300 mt-1">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 48" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 48L60 42.7C120 37.3 240 26.7 360 21.3C480 16 600 16 720 18.7C840 21.3 960 26.7 1080 29.3C1200 32 1320 32 1380 32L1440 32V48H1380C1320 48 1200 48 1080 48C960 48 840 48 720 48C600 48 480 48 360 48C240 48 120 48 60 48H0Z" fill="#f8fafb"/>
        </svg>
      </div>
    </section>
  );
}
