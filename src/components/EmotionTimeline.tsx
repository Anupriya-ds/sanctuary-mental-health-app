'use client';

import React, { useState } from 'react';
import { JournalEntry } from '@/lib/empathyEngine';
import { useAuth } from '@/context/AuthContext';
import { Heart, Calendar, Filter, Trash2, Download, Eye, Sparkles, MessageCircle, Wind, X, ShieldCheck } from 'lucide-react';

interface EmotionTimelineProps {
  entries: JournalEntry[];
  onDeleteEntry: (id: string) => void;
  onExport: () => void;
  onStartGrounding: (exercise: JournalEntry['analysis']['groundingExercise']) => void;
}

export const EmotionTimeline: React.FC<EmotionTimelineProps> = ({
  entries,
  onDeleteEntry,
  onExport,
  onStartGrounding
}) => {
  const { user, isAuthenticated } = useAuth();
  const [selectedFilter, setSelectedFilter] = useState<string>('All');
  const [activeEntryModal, setActiveEntryModal] = useState<JournalEntry | null>(null);

  const filters = [
    'All',
    'Academic & Professional Burnout',
    'Imposter Syndrome',
    'Generalized Anxiety & Overthinking',
    'Loneliness & Isolation',
    'Emotional Fatigue',
    'Gentle Joy & Gratitude'
  ];

  const filteredEntries = entries.filter((e) => {
    if (selectedFilter === 'All') return true;
    return e.analysis.primaryEmotion === selectedFilter;
  });

  return (
    <div className="w-full cozy-card-white rounded-3xl p-6 sm:p-8 mb-12 border border-slate-200 shadow-pro-lg">
      
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-200">
        <div>
          <h3 className="text-xl sm:text-2xl font-black text-slate-900 flex items-center gap-2">
            <Heart className="w-5 h-5 text-indigo-600 fill-indigo-100" />
            Emotion Journal & Mood History
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 font-medium">
            {isAuthenticated && user ? (
              <span className="flex items-center gap-1 text-emerald-700 font-semibold mt-0.5">
                <ShieldCheck className="w-3.5 h-3.5" /> Synced to {user.email}
              </span>
            ) : (
              'Track emotional nuances over time through clear pastel mood indicators'
            )}
          </p>
        </div>

        <button
          onClick={onExport}
          className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold border border-slate-200 flex items-center space-x-1.5 transition-colors shadow-sm"
        >
          <Download className="w-3.5 h-3.5 text-indigo-600" />
          <span>Export Private Backup</span>
        </button>
      </div>

      {/* Filter Category Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-6 no-scrollbar">
        <span className="text-xs font-bold text-slate-500 flex items-center gap-1 shrink-0">
          <Filter className="w-3.5 h-3.5" /> Filter:
        </span>
        {filters.map((f) => {
          const isSelected = selectedFilter === f;
          return (
            <button
              key={f}
              onClick={() => setSelectedFilter(f)}
              className={`px-3 py-1.5 rounded-full text-xs font-bold shrink-0 transition-all ${
                isSelected
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200/80 border border-slate-200'
              }`}
            >
              {f === 'All' ? 'All Moods' : f.split(' ')[0]}
            </button>
          );
        })}
      </div>

      {/* Entries Timeline List */}
      {filteredEntries.length === 0 ? (
        <div className="text-center py-12 bg-slate-50 rounded-2xl border border-dashed border-slate-300">
          <Sparkles className="w-8 h-8 text-indigo-600 mx-auto mb-2 opacity-60" />
          <p className="text-sm font-bold text-slate-800">No journal entries under this mood category yet.</p>
          <p className="text-xs text-slate-500 font-medium mt-1">Tap the microphone above to create your first entry!</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredEntries.map((entry) => {
            const formattedDate = new Date(entry.timestamp).toLocaleDateString(undefined, {
              weekday: 'short',
              month: 'short',
              day: 'numeric'
            });

            return (
              <div
                key={entry.id}
                className="p-4 sm:p-5 rounded-2xl bg-slate-50/70 border border-slate-200 hover:bg-white hover:border-slate-300 transition-all duration-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 group shadow-sm"
              >
                {/* Mood Bubble & Entry Info */}
                <div className="flex items-start space-x-3.5">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 shadow-sm transition-transform group-hover:scale-105"
                    style={{ backgroundColor: entry.analysis.moodColor }}
                  >
                    <Heart className="w-5 h-5 text-white fill-white/30" />
                  </div>

                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="text-xs font-bold text-slate-700 flex items-center gap-1">
                        <Calendar className="w-3 h-3 text-slate-400" />
                        {formattedDate} • {entry.analysis.timestamp}
                      </span>
                      <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-extrabold ${entry.analysis.badgeBgClass} ${entry.analysis.badgeTextClass}`}>
                        {entry.analysis.primaryEmotion}
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-800 font-medium line-clamp-2 italic">
                      "{entry.rawTranscript}"
                    </p>

                    {entry.userNotes && (
                      <p className="text-[11px] text-indigo-600 font-bold mt-1 flex items-center gap-1">
                        <Sparkles className="w-3 h-3" /> Note: {entry.userNotes}
                      </p>
                    )}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center space-x-2 shrink-0 self-end sm:self-center">
                  <button
                    onClick={() => setActiveEntryModal(entry)}
                    className="px-3 py-1.5 rounded-xl bg-white hover:bg-slate-100 text-slate-800 text-xs font-bold border border-slate-200 flex items-center space-x-1 transition-colors shadow-sm"
                  >
                    <Eye className="w-3.5 h-3.5 text-indigo-600" />
                    <span>View</span>
                  </button>

                  <button
                    onClick={() => onDeleteEntry(entry.id)}
                    className="p-1.5 rounded-xl bg-white hover:bg-rose-50 text-slate-400 hover:text-rose-600 border border-slate-200 transition-colors shadow-sm"
                    title="Delete Entry"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Entry Modal Detail */}
      {activeEntryModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-xl w-full border border-slate-200 shadow-pro-lg relative max-h-[90vh] overflow-y-auto">
            
            <button
              onClick={() => setActiveEntryModal(null)}
              className="absolute top-5 right-5 p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-500 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center space-x-3 mb-4">
              <div
                className="w-8 h-8 rounded-xl flex items-center justify-center text-white"
                style={{ backgroundColor: activeEntryModal.analysis.moodColor }}
              >
                <Heart className="w-4 h-4 fill-current" />
              </div>
              <div>
                <span className="text-xs font-bold text-slate-500">
                  {new Date(activeEntryModal.timestamp).toLocaleDateString()} at {activeEntryModal.analysis.timestamp}
                </span>
                <h4 className="text-lg font-black text-slate-900">
                  {activeEntryModal.analysis.primaryEmotion}
                </h4>
              </div>
            </div>

            <div className="my-4 p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-800 italic font-medium">
              "{activeEntryModal.rawTranscript}"
            </div>

            <div className="my-4 p-4 rounded-2xl bg-indigo-50/70 border border-indigo-200 space-y-1">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-indigo-700 flex items-center gap-1">
                <MessageCircle className="w-3.5 h-3.5" /> Validation
              </span>
              <p className="text-xs sm:text-sm text-slate-900 font-semibold">
                {activeEntryModal.analysis.empathyValidation}
              </p>
            </div>

            <div className="my-4 p-4 rounded-2xl bg-teal-50/70 border border-teal-200 flex items-center justify-between gap-3">
              <div>
                <span className="text-xs font-bold text-teal-800 block">
                  Grounding: {activeEntryModal.analysis.groundingExercise.title}
                </span>
                <p className="text-xs text-slate-600 font-medium">
                  {activeEntryModal.analysis.groundingExercise.instructions}
                </p>
              </div>
              <button
                onClick={() => {
                  const ex = activeEntryModal.analysis.groundingExercise;
                  setActiveEntryModal(null);
                  onStartGrounding(ex);
                }}
                className="px-3 py-1.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold flex items-center gap-1 shrink-0"
              >
                <Wind className="w-3.5 h-3.5" /> Start
              </button>
            </div>

            {activeEntryModal.userNotes && (
              <div className="mt-4 pt-4 border-t border-slate-200 text-xs">
                <span className="font-bold text-slate-900">Your Notes: </span>
                <span className="text-slate-600 font-medium">{activeEntryModal.userNotes}</span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
