import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import type { FitnessPlan } from '../types/fitness';
import { Download, RefreshCw, CheckCircle } from 'lucide-react';

interface ResultCardProps {
  plan: FitnessPlan;
  onReset: () => void;
}

export default function ResultCard({ plan, onReset }: ResultCardProps) {
  const handlePrint = () => {
    window.print();
  };

  return (
    <section className="max-w-5xl mx-auto px-4 py-12" id="result">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center">
            <CheckCircle size={20} className="text-emerald-600" />
          </div>
          <div>
            <h2 className="text-2xl font-extrabold text-gray-900">Your Fitness Plan is Ready</h2>
            <p className="text-sm text-gray-500">
              Generated on {plan.generatedAt.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
            </p>
          </div>
        </div>
        <div className="flex gap-3">
          <button
            onClick={handlePrint}
            className="flex items-center gap-2 bg-white border border-gray-200 text-gray-700 px-4 py-2 rounded-xl text-sm font-medium hover:bg-gray-50 transition-colors shadow-sm"
          >
            <Download size={15} />
            Print / Save PDF
          </button>
          <button
            onClick={onReset}
            className="flex items-center gap-2 bg-emerald-600 text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-emerald-700 transition-colors shadow-sm"
          >
            <RefreshCw size={15} />
            New Plan
          </button>
        </div>
      </div>

      {/* Plan content */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-10">
        <div className="result-content">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {plan.rawMarkdown}
          </ReactMarkdown>
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="mt-8 bg-gradient-to-r from-emerald-900 to-green-800 rounded-2xl p-6 md:p-8 text-white text-center">
        <h3 className="text-xl font-bold mb-2">Ready to take it further?</h3>
        <p className="text-emerald-200 text-sm mb-4">Connect with a real coach, track your progress, or generate a new plan with updated details.</p>
        <button
          onClick={onReset}
          className="bg-lime-400 text-emerald-950 font-bold px-6 py-2.5 rounded-xl text-sm hover:bg-lime-300 transition-colors"
        >
          Generate Another Plan
        </button>
      </div>
    </section>
  );
}
