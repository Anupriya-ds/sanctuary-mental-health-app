'use client';

import React, { useState, useEffect } from 'react';
import { GroundingExercise } from '@/lib/empathyEngine';
import { Wind, X, Play, Pause, RotateCcw, CheckCircle } from 'lucide-react';

interface BreathingGuideModalProps {
  exercise?: GroundingExercise | null;
  onClose: () => void;
}

type Phase = 'Inhale' | 'Hold' | 'Exhale' | 'Rest';

export const BreathingGuideModal: React.FC<BreathingGuideModalProps> = ({ exercise, onClose }) => {
  const [isActive, setIsActive] = useState(false);
  const [preset, setPreset] = useState<'4-7-8' | 'box' | '3-3-3'>('4-7-8');
  const [phase, setPhase] = useState<Phase>('Inhale');
  const [secondsLeft, setSecondsLeft] = useState(4);
  const [completedCycles, setCompletedCycles] = useState(0);

  // Timing configurations
  const timings = {
    '4-7-8': { Inhale: 4, Hold: 7, Exhale: 8, Rest: 0 },
    'box': { Inhale: 4, Hold: 4, Exhale: 4, Rest: 4 },
    '3-3-3': { Inhale: 3, Hold: 3, Exhale: 3, Rest: 0 }
  };

  const currentTiming = timings[preset];

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isActive) {
      timer = setInterval(() => {
        setSecondsLeft((prev) => {
          if (prev <= 1) {
            // Transition to next phase
            if (phase === 'Inhale') {
              setPhase('Hold');
              return currentTiming.Hold;
            } else if (phase === 'Hold') {
              setPhase('Exhale');
              return currentTiming.Exhale;
            } else if (phase === 'Exhale') {
              if (currentTiming.Rest > 0) {
                setPhase('Rest');
                return currentTiming.Rest;
              } else {
                setPhase('Inhale');
                setCompletedCycles((c) => c + 1);
                return currentTiming.Inhale;
              }
            } else if (phase === 'Rest') {
              setPhase('Inhale');
              setCompletedCycles((c) => c + 1);
              return currentTiming.Inhale;
            }
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => clearInterval(timer);
  }, [isActive, phase, preset, currentTiming]);

  const toggleActive = () => {
    setIsActive(!isActive);
  };

  const resetSession = () => {
    setIsActive(false);
    setPhase('Inhale');
    setSecondsLeft(currentTiming.Inhale);
    setCompletedCycles(0);
  };

  const getPhaseInstruction = () => {
    switch (phase) {
      case 'Inhale': return 'Breathe in slowly through your nose...';
      case 'Hold': return 'Hold your breath softly...';
      case 'Exhale': return 'Exhale completely with a gentle sigh...';
      case 'Rest': return 'Pause and rest easy...';
    }
  };

  const getCircleScale = () => {
    if (!isActive) return 'scale-100 opacity-80';
    if (phase === 'Inhale') return 'scale-125 opacity-100 duration-4000';
    if (phase === 'Hold') return 'scale-125 opacity-90 duration-1000';
    if (phase === 'Exhale') return 'scale-90 opacity-70 duration-8000';
    return 'scale-90 opacity-60';
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-sanctuary-charcoal/50 backdrop-blur-md animate-fade-in">
      <div className="bg-sanctuary-bg rounded-4xl p-6 sm:p-10 max-w-lg w-full border border-sanctuary-cardBorder shadow-cozy-lg relative text-center">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-2xl bg-sanctuary-card hover:bg-sanctuary-cardBorder text-sanctuary-charcoalMuted transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Title */}
        <div className="flex justify-center mb-2">
          <span className="px-3 py-1 rounded-full bg-sanctuary-sage/15 text-sanctuary-sageDark text-xs font-bold uppercase tracking-wider flex items-center gap-1.5">
            <Wind className="w-3.5 h-3.5" />
            Guided Somatic Breathing
          </span>
        </div>
        
        <h3 className="text-2xl font-extrabold text-sanctuary-charcoal">
          {exercise ? exercise.title : 'Somatic De-escalation'}
        </h3>
        <p className="text-xs sm:text-sm text-sanctuary-charcoalMuted mt-1 mb-6">
          Allow your body to gently drop its tension
        </p>

        {/* Preset selector */}
        <div className="flex justify-center gap-2 mb-8">
          {(['4-7-8', 'box', '3-3-3'] as const).map((p) => (
            <button
              key={p}
              onClick={() => {
                setPreset(p);
                setIsActive(false);
                setPhase('Inhale');
                setSecondsLeft(timings[p].Inhale);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                preset === p
                  ? 'bg-sanctuary-sage text-white shadow-cozy'
                  : 'bg-sanctuary-card text-sanctuary-charcoalMuted hover:bg-sanctuary-cardBorder'
              }`}
            >
              {p === '4-7-8' ? '4-7-8 Relaxation' : p === 'box' ? 'Box Breathing' : '3-3-3 Quick Calm'}
            </button>
          ))}
        </div>

        {/* Animated Expanding Breathing Circle */}
        <div className="relative w-56 h-56 sm:w-64 sm:h-64 mx-auto my-6 flex items-center justify-center">
          {/* Outer glow ring */}
          <div
            className={`absolute inset-0 rounded-full bg-sanctuary-sageLight/50 transition-all ease-in-out ${getCircleScale()}`}
          />
          {/* Inner solid circle */}
          <div
            className={`relative z-10 w-44 h-44 sm:w-52 sm:h-52 rounded-full bg-sanctuary-sage text-white flex flex-col items-center justify-center shadow-glow-sage transition-all ease-in-out ${getCircleScale()}`}
          >
            <span className="text-xs font-bold uppercase tracking-widest text-white/80 mb-1">
              {phase}
            </span>
            <span className="text-4xl sm:text-5xl font-black font-mono">
              {secondsLeft}s
            </span>
          </div>
        </div>

        {/* Dynamic Instruction */}
        <p className="text-base font-semibold text-sanctuary-charcoal h-10 flex items-center justify-center">
          {getPhaseInstruction()}
        </p>

        {/* Controls */}
        <div className="flex items-center justify-center space-x-4 mt-6">
          <button
            onClick={toggleActive}
            className="px-6 py-3 rounded-2xl bg-sanctuary-terracotta hover:bg-sanctuary-terracottaDark text-white font-bold text-sm shadow-cozy flex items-center space-x-2 transition-all hover:scale-105"
          >
            {isActive ? (
              <>
                <Pause className="w-4 h-4" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4" />
                <span>Start Session</span>
              </>
            )}
          </button>

          <button
            onClick={resetSession}
            className="p-3 rounded-2xl bg-sanctuary-card hover:bg-sanctuary-cardBorder text-sanctuary-charcoalMuted transition-colors"
            title="Reset"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>

        {/* Completed Cycles Footer */}
        {completedCycles > 0 && (
          <div className="mt-6 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
            <CheckCircle className="w-4 h-4 text-emerald-600" />
            <span>{completedCycles} Cycles Completed — Well Done</span>
          </div>
        )}
      </div>
    </div>
  );
};
