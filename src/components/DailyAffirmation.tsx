'use client';

import React, { useState } from 'react';
import { Sparkles, RefreshCw, Heart } from 'lucide-react';

const AFFIRMATIONS = [
  {
    quote: "You don't have to carry every worry at once. Just breathe through this present moment.",
    theme: "Resting the Mind"
  },
  {
    quote: "Your worth is not measured by your productivity, grades, or external validation.",
    theme: "Self-Worth"
  },
  {
    quote: "It is okay to pause, re-calibrate, and give yourself grace when things feel heavy.",
    theme: "Gentle Grace"
  },
  {
    quote: "You belong in the spaces you inhabit. Your unique voice and journey have quiet strength.",
    theme: "Imposter Relief"
  },
  {
    quote: "Small steps taken with gentle self-compassion build a steady, lasting peace.",
    theme: "Patience"
  }
];

export const DailyAffirmation: React.FC = () => {
  const [index, setIndex] = useState(0);

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % AFFIRMATIONS.length);
  };

  const current = AFFIRMATIONS[index];

  return (
    <div className="w-full cozy-card-white rounded-3xl p-5 sm:p-6 mb-8 border border-slate-200 shadow-pro relative overflow-hidden transition-all duration-300 hover:shadow-pro-lg">
      <div className="absolute -right-6 -bottom-6 w-32 h-32 rounded-full bg-indigo-50 blur-2xl pointer-events-none" />
      <div className="flex items-start justify-between">
        <div className="flex items-center space-x-2 text-indigo-600 mb-2">
          <Sparkles className="w-4 h-4" />
          <span className="text-xs font-black uppercase tracking-wider">{current.theme}</span>
        </div>
        <button
          onClick={handleNext}
          className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-500 transition-colors"
          title="Next Reflection"
        >
          <RefreshCw className="w-3.5 h-3.5" />
        </button>
      </div>

      <blockquote className="text-sm sm:text-base italic text-slate-900 font-semibold leading-relaxed my-1">
        "{current.quote}"
      </blockquote>

      <div className="flex items-center space-x-1.5 text-xs text-slate-500 font-medium mt-3">
        <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-100" />
        <span>Daily reminder for your mental clarity</span>
      </div>
    </div>
  );
};
