'use client';

import React, { useState, useEffect } from 'react';
import { AuthProvider } from '@/context/AuthContext';
import { Navbar } from '@/components/Navbar';
import { DailyAffirmation } from '@/components/DailyAffirmation';
import { VoiceJournalHero } from '@/components/VoiceJournalHero';
import { EmpathyEngineCard } from '@/components/EmpathyEngineCard';
import { EmotionTimeline } from '@/components/EmotionTimeline';
import { BreathingGuideModal } from '@/components/BreathingGuideModal';
import { AmbientSoundPlayer } from '@/components/AmbientSoundPlayer';
import { SupportModal } from '@/components/SupportModal';
import { SettingsModal } from '@/components/SettingsModal';

import { EmpathyAnalysisResult, GroundingExercise, JournalEntry } from '@/lib/empathyEngine';
import {
  getStoredEntries,
  saveEntryToStorage,
  deleteEntryFromStorage,
  clearAllStoredEntries,
  exportEntriesJSON,
  getStoredSettings
} from '@/lib/storage';
import { HeartHandshake, ShieldCheck } from 'lucide-react';

function SanctuaryApp() {
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [currentAnalysis, setCurrentAnalysis] = useState<EmpathyAnalysisResult | null>(null);
  const [currentTranscript, setCurrentTranscript] = useState('');

  // Modals & Panels
  const [isBreathingOpen, setIsBreathingOpen] = useState(false);
  const [activeGroundingExercise, setActiveGroundingExercise] = useState<GroundingExercise | null>(null);
  const [isSoundsOpen, setIsSoundsOpen] = useState(false);
  const [activeSoundsCount, setActiveSoundsCount] = useState(0);
  const [isSupportOpen, setIsSupportOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  useEffect(() => {
    const loaded = getStoredEntries();
    setEntries(loaded);
  }, []);

  const handleAnalyzeText = async (text: string) => {
    setIsAnalyzing(true);
    setCurrentTranscript(text);
    setCurrentAnalysis(null);

    const settings = getStoredSettings();

    try {
      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text,
          apiKey: settings.apiKey,
          apiProvider: settings.apiProvider
        })
      });

      if (res.ok) {
        const result: EmpathyAnalysisResult = await res.json();
        setCurrentAnalysis(result);
      } else {
        console.error('API route returned error status:', res.status);
      }
    } catch (err) {
      console.error('Error contacting analyze API route:', err);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleSaveEntry = (userNotes: string) => {
    if (!currentAnalysis || !currentTranscript) return;

    const newEntry: JournalEntry = {
      id: `entry-${Date.now()}`,
      date: new Date().toISOString(),
      timestamp: Date.now(),
      rawTranscript: currentTranscript,
      analysis: currentAnalysis,
      userNotes: userNotes.trim() ? userNotes : undefined
    };

    const updated = saveEntryToStorage(newEntry);
    setEntries(updated);
  };

  const handleDeleteEntry = (id: string) => {
    const updated = deleteEntryFromStorage(id);
    setEntries(updated);
  };

  const handleClearAll = () => {
    clearAllStoredEntries();
    setEntries([]);
  };

  const handleStartGrounding = (exercise: GroundingExercise) => {
    setActiveGroundingExercise(exercise);
    setIsBreathingOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans relative">
      
      {/* Navigation Header */}
      <Navbar
        onOpenBreathing={() => {
          setActiveGroundingExercise(null);
          setIsBreathingOpen(true);
        }}
        onOpenSounds={() => setIsSoundsOpen(true)}
        onOpenSupport={() => setIsSupportOpen(true)}
        onOpenSettings={() => setIsSettingsOpen(true)}
        activeSoundsCount={activeSoundsCount}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-5xl mx-auto w-full px-4 sm:px-6 pt-6 sm:pt-10 pb-16">
        
        {/* Daily Inspiration / Affirmation Banner */}
        <DailyAffirmation />

        {/* Voice-to-Text & Thought Analysis Hero Section */}
        <VoiceJournalHero
          onAnalyze={handleAnalyzeText}
          isAnalyzing={isAnalyzing}
        />

        {/* Empathy Engine Output Response Card */}
        {currentAnalysis && (
          <EmpathyEngineCard
            analysis={currentAnalysis}
            rawTranscript={currentTranscript}
            onSaveEntry={handleSaveEntry}
            onStartGrounding={handleStartGrounding}
          />
        )}

        {/* Emotion Journal & History Section */}
        <EmotionTimeline
          entries={entries}
          onDeleteEntry={handleDeleteEntry}
          onExport={exportEntriesJSON}
          onStartGrounding={handleStartGrounding}
        />

      </main>

      {/* Footer */}
      <footer className="w-full bg-white border-t border-slate-200 py-8 px-4 text-center text-xs text-slate-500 font-medium">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center space-x-2">
            <HeartHandshake className="w-4 h-4 text-indigo-600" />
            <span className="font-extrabold text-slate-900">Sanctuary</span>
            <span>— A bright, professional mental health confidant</span>
          </div>

          <div className="flex items-center space-x-4">
            <span className="flex items-center gap-1 text-emerald-700 font-bold">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> Google Verified & Private
            </span>
            <span>•</span>
            <button
              onClick={() => setIsSupportOpen(true)}
              className="hover:underline text-rose-600 font-bold"
            >
              Need Urgent Help?
            </button>
          </div>
        </div>
      </footer>

      {/* Modals */}
      {isBreathingOpen && (
        <BreathingGuideModal
          exercise={activeGroundingExercise}
          onClose={() => {
            setIsBreathingOpen(false);
            setActiveGroundingExercise(null);
          }}
        />
      )}

      <AmbientSoundPlayer
        isOpen={isSoundsOpen}
        onClose={() => setIsSoundsOpen(false)}
        onActiveCountChange={setActiveSoundsCount}
      />

      <SupportModal
        isOpen={isSupportOpen}
        onClose={() => setIsSupportOpen(false)}
      />

      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        onExport={exportEntriesJSON}
        onClearAll={handleClearAll}
      />

    </div>
  );
}

export default function Home() {
  return (
    <AuthProvider>
      <SanctuaryApp />
    </AuthProvider>
  );
}
