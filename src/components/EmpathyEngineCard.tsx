'use client';

import React, { useState } from 'react';
import { EmpathyAnalysisResult, GroundingExercise } from '@/lib/empathyEngine';
import { Heart, Sparkles, Wind, CheckCircle2, BookmarkPlus, MessageCircle, Activity } from 'lucide-react';

interface EmpathyEngineCardProps {
  analysis: EmpathyAnalysisResult;
  rawTranscript: string;
  onSaveEntry: (userNotes: string) => void;
  onStartGrounding: (exercise: GroundingExercise) => void;
}

export const EmpathyEngineCard: React.FC<EmpathyEngineCardProps> = ({
  analysis,
  rawTranscript,
  onSaveEntry,
  onStartGrounding
}) => {
  const [userNotes, setUserNotes] = useState('');
  const [isSaved, setIsSaved] = useState(false);

  const handleSave = () => {
    onSaveEntry(userNotes);
    setIsSaved(true);
  };

  return (
    <div className="w-full cozy-card-white rounded-3xl p-6 sm:p-8 mb-10 border border-slate-200 shadow-pro-lg relative overflow-hidden transition-all duration-300">
      
      {/* Top Header Badge */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-slate-200">
        <div className="flex items-center space-x-3">
          <div className="w-3.5 h-3.5 rounded-full" style={{ backgroundColor: analysis.moodColor }} />
          <h3 className="text-xl sm:text-2xl font-black text-slate-900">
            The Empathy Engine Response
          </h3>
        </div>
        <span className="text-xs font-bold text-slate-500 flex items-center gap-1.5 bg-slate-100 px-3 py-1 rounded-full border border-slate-200">
          <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
          Tone: {analysis.toneSummary}
        </span>
      </div>

      {/* Emotion Badges & Intensity Meter */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-6">
        
        {/* Primary & Secondary Emotion Badges */}
        <div className="md:col-span-2 space-y-2">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
            Identified Emotional State
          </span>
          <div className="flex flex-wrap gap-2">
            <span
              className={`px-3.5 py-1.5 rounded-xl font-bold text-xs sm:text-sm flex items-center gap-1.5 shadow-sm ${analysis.badgeBgClass} ${analysis.badgeTextClass}`}
            >
              <Heart className="w-3.5 h-3.5 fill-current" />
              {analysis.primaryEmotion}
            </span>

            {analysis.secondaryEmotions.map((sec, idx) => (
              <span
                key={idx}
                className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-100 text-slate-800 border border-slate-200"
              >
                {sec}
              </span>
            ))}
          </div>
        </div>

        {/* Intensity Meter */}
        <div className="space-y-1.5 bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
          <div className="flex items-center justify-between text-xs font-extrabold text-slate-900">
            <span className="flex items-center gap-1">
              <Activity className="w-3.5 h-3.5 text-indigo-600" />
              Emotional Volume
            </span>
            <span>{analysis.intensity} / 10</span>
          </div>
          <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{
                width: `${analysis.intensity * 10}%`,
                backgroundColor: analysis.moodColor
              }}
            />
          </div>
          <p className="text-[11px] font-medium text-slate-500 text-right">
            {analysis.intensity > 7 ? 'High intensity — gentle rest advised' : 'Moderate processing'}
          </p>
        </div>
      </div>

      {/* Confidant Validation Layer */}
      <div className="my-6 p-5 sm:p-6 rounded-2xl bg-indigo-50/60 border border-indigo-200 relative">
        <div className="flex items-start space-x-3">
          <div className="p-2 rounded-xl bg-indigo-600 text-white shadow-sm shrink-0 mt-0.5">
            <MessageCircle className="w-5 h-5" />
          </div>
          <div className="space-y-1.5">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-indigo-700">
              Validation & Compassionate Reflection
            </h4>
            <p className="text-base sm:text-lg font-semibold text-slate-900 leading-relaxed italic">
              "{analysis.empathyValidation}"
            </p>
          </div>
        </div>
      </div>

      {/* Recommended Somatic Grounding Exercise Card */}
      <div className="my-6 p-5 sm:p-6 rounded-2xl bg-teal-50/60 border border-teal-200 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center space-x-2 text-teal-700">
            <Wind className="w-4 h-4 animate-pulse-slow" />
            <span className="text-xs font-bold uppercase tracking-wider">Suggested Grounding Exercise</span>
          </div>
          <h4 className="text-lg font-bold text-slate-900">
            {analysis.groundingExercise.title}
          </h4>
          <p className="text-xs sm:text-sm text-slate-600 font-medium">
            {analysis.groundingExercise.instructions}
          </p>
        </div>

        <button
          onClick={() => onStartGrounding(analysis.groundingExercise)}
          className="px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs sm:text-sm shadow-sm flex items-center space-x-2 transition-all hover:scale-105 whitespace-nowrap"
        >
          <Wind className="w-4 h-4" />
          <span>Begin Exercise ({analysis.groundingExercise.duration})</span>
        </button>
      </div>

      {/* Reflection Prompt & Personal Notes */}
      <div className="my-6 space-y-3">
        <label className="block text-xs font-bold uppercase tracking-wider text-slate-600">
          Gentle Reflection Prompt: <span className="text-slate-900 font-semibold normal-case italic">"{analysis.reflectionPrompt}"</span>
        </label>
        <textarea
          value={userNotes}
          onChange={(e) => setUserNotes(e.target.value)}
          placeholder="Add any quiet follow-up thoughts or personal commitments here..."
          rows={2}
          className="w-full rounded-2xl p-3.5 bg-slate-50 border border-slate-300 focus:border-indigo-600 text-sm text-slate-900 placeholder-slate-400 resize-none"
        />
      </div>

      {/* Save Action Bar */}
      <div className="flex items-center justify-between pt-4 border-t border-slate-200">
        <div className="text-xs text-slate-500 font-medium">
          Original transcript: <span className="italic truncate max-w-xs inline-block align-bottom">{rawTranscript.slice(0, 45)}...</span>
        </div>

        <button
          onClick={handleSave}
          disabled={isSaved}
          className={`px-6 py-3 rounded-xl font-bold text-xs sm:text-sm flex items-center space-x-2 transition-all shadow-sm ${
            isSaved
              ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
              : 'bg-slate-900 hover:bg-slate-800 text-white hover:scale-105'
          }`}
        >
          {isSaved ? (
            <>
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>Saved to Private Journal</span>
            </>
          ) : (
            <>
              <BookmarkPlus className="w-4 h-4" />
              <span>Save to Sanctuary History</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};
