'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '@/context/AuthContext';
import { Mic, MicOff, Sparkles, Volume2, Clock, Trash2, Send, AlertCircle, Edit3, ShieldCheck } from 'lucide-react';

interface VoiceJournalHeroProps {
  onAnalyze: (text: string) => void;
  isAnalyzing: boolean;
}

interface SpeechRecognitionErrorEvent extends Event {
  error: string;
}

interface SpeechRecognitionEvent extends Event {
  results: {
    [index: number]: {
      [index: number]: {
        transcript: string;
      };
    };
  };
}

interface SpeechRecognitionInstance extends EventTarget {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  start: () => void;
  stop: () => void;
  abort: () => void;
  onresult: (event: SpeechRecognitionEvent) => void;
  onerror: (event: SpeechRecognitionErrorEvent) => void;
  onend: () => void;
}

export const VoiceJournalHero: React.FC<VoiceJournalHeroProps> = ({ onAnalyze, isAnalyzing }) => {
  const { user, isAuthenticated, loginWithGoogle } = useAuth();
  const [isRecording, setIsRecording] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [audioPace, setAudioPace] = useState<'Calm' | 'Moderate' | 'Hurried'>('Calm');
  const [micSupported, setMicSupported] = useState(true);
  const [audioLevel, setAudioLevel] = useState(0);
  const [recordingDuration, setRecordingDuration] = useState(0);
  
  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const audioAnimRef = useRef<number | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const SpeechRecognition =
        (window as unknown as { SpeechRecognition: new () => SpeechRecognitionInstance }).SpeechRecognition ||
        (window as unknown as { webkitSpeechRecognition: new () => SpeechRecognitionInstance }).webkitSpeechRecognition;

      if (SpeechRecognition) {
        try {
          const rec = new SpeechRecognition();
          rec.continuous = true;
          rec.interimResults = true;
          rec.lang = 'en-US';

          rec.onresult = (event: SpeechRecognitionEvent) => {
            let currentText = '';
            for (let i = 0; i < Object.keys(event.results).length; i++) {
              currentText += event.results[i][0].transcript + ' ';
            }
            setTranscript(currentText.trim());

            if (currentText.length > 80) {
              setAudioPace('Hurried');
            } else if (currentText.length > 30) {
              setAudioPace('Moderate');
            } else {
              setAudioPace('Calm');
            }
          };

          rec.onerror = (e: SpeechRecognitionErrorEvent) => {
            if (e.error === 'not-allowed') {
              setMicSupported(false);
            }
          };

          rec.onend = () => {
            setIsRecording(false);
          };

          recognitionRef.current = rec;
        } catch {
          setMicSupported(false);
        }
      } else {
        setMicSupported(false);
      }
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (audioAnimRef.current) cancelAnimationFrame(audioAnimRef.current);
    };
  }, []);

  const startRecording = () => {
    if (!recognitionRef.current) {
      setMicSupported(false);
      return;
    }
    try {
      recognitionRef.current.start();
      setIsRecording(true);
      setRecordingDuration(0);

      timerRef.current = setInterval(() => {
        setRecordingDuration((prev) => prev + 1);
      }, 1000);

      const simulateAudioBars = () => {
        setAudioLevel(Math.floor(Math.random() * 80) + 20);
        audioAnimRef.current = requestAnimationFrame(simulateAudioBars);
      };
      simulateAudioBars();
    } catch (err) {
      console.error('Failed to start recording:', err);
    }
  };

  const stopRecording = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
    setIsRecording(false);
    if (timerRef.current) clearInterval(timerRef.current);
    if (audioAnimRef.current) cancelAnimationFrame(audioAnimRef.current);
    setAudioLevel(0);
  };

  const toggleRecording = () => {
    if (isRecording) {
      stopRecording();
    } else {
      startRecording();
    }
  };

  const handleClear = () => {
    setTranscript('');
    stopRecording();
  };

  const handleAnalyzeClick = () => {
    if (!transcript.trim()) return;
    if (isRecording) stopRecording();
    onAnalyze(transcript);
  };

  const setSamplePrompt = (sampleText: string) => {
    setTranscript(sampleText);
  };

  return (
    <div className="w-full cozy-card-white rounded-3xl p-6 sm:p-10 mb-10 border border-slate-200 shadow-pro-lg relative overflow-hidden transition-all duration-300">
      
      {/* Background Subtle Gradient Blobs */}
      <div className="absolute top-0 right-1/4 w-80 h-80 rounded-full bg-indigo-50/60 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-72 h-72 rounded-full bg-teal-50/60 blur-3xl pointer-events-none" />

      {/* Auth Banner */}
      {isAuthenticated && user ? (
        <div className="mb-6 inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold border border-emerald-200">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span>Logged in as <strong>{user.name}</strong> ({user.email})</span>
        </div>
      ) : (
        <div className="mb-6 inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold border border-indigo-200">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Guest Mode — <button onClick={loginWithGoogle} className="underline hover:text-indigo-900 font-extrabold">Sign in with Google</button> to sync entries across devices</span>
        </div>
      )}

      {/* Header title */}
      <div className="text-center max-w-2xl mx-auto mb-8">
        <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mb-3">
          How is your heart feeling today?
        </h2>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-medium">
          Speak naturally or type your raw thoughts below. Sanctuary’s Empathy Engine processes the emotions beneath your words.
        </p>
      </div>

      {/* Microphone Main Circle */}
      <div className="flex flex-col items-center justify-center my-6">
        <div className="relative flex items-center justify-center">
          
          {isRecording && (
            <>
              <div className="absolute w-36 h-36 rounded-full bg-indigo-600/20 animate-ping" />
              <div className="absolute w-44 h-44 rounded-full bg-indigo-100 animate-pulse" />
            </>
          )}

          <button
            onClick={toggleRecording}
            disabled={isAnalyzing}
            className={`relative z-10 w-28 h-28 sm:w-32 sm:h-32 rounded-full flex flex-col items-center justify-center shadow-pro-lg transition-all duration-300 transform active:scale-95 ${
              isRecording
                ? 'bg-rose-500 text-white shadow-lg scale-105'
                : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-glow-primary hover:scale-105'
            }`}
          >
            {isRecording ? (
              <MicOff className="w-10 h-10 mb-1 animate-pulse" />
            ) : (
              <Mic className="w-10 h-10 mb-1" />
            )}
            <span className="text-[11px] font-extrabold tracking-wider uppercase">
              {isRecording ? 'Listening...' : 'Tap to Voice'}
            </span>
          </button>
        </div>

        {/* Live Audio Level Equalizer Bar */}
        {isRecording && (
          <div className="flex items-center space-x-1 mt-6 h-6">
            {[40, 70, 90, 60, 100, 50, 80, 30, 90, 60].map((h, i) => (
              <div
                key={i}
                className="w-1.5 bg-indigo-600 rounded-full transition-all duration-150"
                style={{
                  height: `${Math.max(8, (h * audioLevel) / 100)}px`
                }}
              />
            ))}
          </div>
        )}

        {/* Recording status timer & indicators */}
        <div className="flex items-center space-x-4 mt-3 text-xs text-slate-500 font-semibold">
          {isRecording && (
            <span className="flex items-center gap-1 font-bold text-rose-600">
              <Clock className="w-3.5 h-3.5 animate-spin" />
              {Math.floor(recordingDuration / 60)}:{(recordingDuration % 60).toString().padStart(2, '0')}
            </span>
          )}
          {!micSupported && (
            <span className="flex items-center gap-1 text-amber-800 bg-amber-50 px-2.5 py-1 rounded-lg border border-amber-200">
              <AlertCircle className="w-3.5 h-3.5 text-amber-600" />
              Web Speech not supported in this browser. You can type directly below!
            </span>
          )}
        </div>
      </div>

      {/* Live Transcript / Input Text Area */}
      <div className="max-w-3xl mx-auto mt-6">
        <div className="relative">
          <textarea
            value={transcript}
            onChange={(e) => setTranscript(e.target.value)}
            placeholder="Tap the microphone above to speak, or type whatever is on your mind..."
            rows={4}
            className="w-full rounded-2xl p-4 sm:p-5 bg-slate-50/90 border border-slate-300 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-600/20 text-slate-900 placeholder-slate-400 text-base leading-relaxed resize-none transition-all shadow-inner"
          />

          {transcript && (
            <button
              onClick={handleClear}
              className="absolute top-3 right-3 p-1.5 rounded-xl bg-white hover:bg-rose-50 text-slate-400 hover:text-rose-600 border border-slate-200 transition-colors"
              title="Clear text"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Acoustic tone parameter indicators */}
        {transcript && (
          <div className="flex flex-wrap items-center justify-between gap-2 mt-3 px-2 text-xs text-slate-600 font-semibold">
            <div className="flex items-center space-x-3">
              <span className="flex items-center gap-1 bg-white px-2.5 py-1 rounded-lg border border-slate-200 shadow-sm">
                <Volume2 className="w-3 h-3 text-indigo-600" />
                Speech Pace: <strong className="text-slate-900">{audioPace}</strong>
              </span>
              <span className="flex items-center gap-1 bg-white px-2.5 py-1 rounded-lg border border-slate-200 shadow-sm">
                <Edit3 className="w-3 h-3 text-indigo-600" />
                {transcript.trim().split(/\s+/).length} words
              </span>
            </div>

            {/* Quick Sample Prompts */}
            <div className="flex items-center space-x-1.5 text-[11px]">
              <span className="text-slate-500 font-bold">Try sample:</span>
              <button
                onClick={() => setSamplePrompt("I'm overwhelmed with 3 finals and my capstone project. I feel like I'm falling behind everyone else.")}
                className="px-2 py-0.5 rounded-md bg-indigo-50 hover:bg-indigo-100 text-indigo-700 transition-colors font-bold"
              >
                Burnout
              </button>
              <button
                onClick={() => setSamplePrompt("I feel so anxious before meetings. What if they realize I don't know what I'm doing?")}
                className="px-2 py-0.5 rounded-md bg-teal-50 hover:bg-teal-100 text-teal-700 transition-colors font-bold"
              >
                Imposter
              </button>
            </div>
          </div>
        )}

        {/* Analyze Button */}
        <div className="mt-6 flex justify-center">
          <button
            onClick={handleAnalyzeClick}
            disabled={!transcript.trim() || isAnalyzing}
            className={`w-full sm:w-auto px-8 py-3.5 rounded-2xl font-bold text-base flex items-center justify-center space-x-2.5 shadow-pro transition-all duration-300 transform active:scale-95 ${
              !transcript.trim() || isAnalyzing
                ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-glow-primary hover:-translate-y-0.5'
            }`}
          >
            {isAnalyzing ? (
              <>
                <Sparkles className="w-5 h-5 animate-spin" />
                <span>Processing Emotional Intelligence...</span>
              </>
            ) : (
              <>
                <Send className="w-5 h-5" />
                <span>Analyze Emotional State & Receive Confidant Response</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
