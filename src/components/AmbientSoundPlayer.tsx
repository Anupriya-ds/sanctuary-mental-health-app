'use client';

import React, { useState } from 'react';
import { ambientEngine } from '@/lib/webAudioSounds';
import { Music, CloudRain, Wind, Waves, Flame, Bell, Volume2, X, Square } from 'lucide-react';

interface AmbientSoundPlayerProps {
  isOpen: boolean;
  onClose: () => void;
  onActiveCountChange: (count: number) => void;
}

interface SoundItem {
  id: string;
  name: string;
  desc: string;
  icon: React.ReactNode;
  color: string;
}

export const AmbientSoundPlayer: React.FC<AmbientSoundPlayerProps> = ({
  isOpen,
  onClose,
  onActiveCountChange
}) => {
  const [playingState, setPlayingState] = useState<Record<string, boolean>>({});
  const [volumes, setVolumes] = useState<Record<string, number>>({
    rain: 0.4,
    wind: 0.4,
    ocean: 0.4,
    fire: 0.3,
    bell: 0.3
  });

  const sounds: SoundItem[] = [
    { id: 'rain', name: 'Soft Rain', desc: 'Gentle raindrops falling on leaves', icon: <CloudRain className="w-5 h-5" />, color: 'bg-sky-100 text-sky-700' },
    { id: 'wind', name: 'Forest Breeze', desc: 'Swaying canopy and mountain air', icon: <Wind className="w-5 h-5" />, color: 'bg-emerald-100 text-emerald-700' },
    { id: 'ocean', name: 'Ocean Waves', desc: 'Rhythmic tide rolling onto shore', icon: <Waves className="w-5 h-5" />, color: 'bg-teal-100 text-teal-700' },
    { id: 'fire', name: 'Cozy Hearth', desc: 'Warm crackling fireplace embers', icon: <Flame className="w-5 h-5" />, color: 'bg-amber-100 text-amber-700' },
    { id: 'bell', name: '432Hz Healing Tone', desc: 'Solfeggio theta binaural relaxation', icon: <Bell className="w-5 h-5" />, color: 'bg-purple-100 text-purple-700' }
  ];

  const handleToggle = (id: string) => {
    const isNowPlaying = ambientEngine.toggleSound(id, volumes[id] || 0.5);
    const updatedState = { ...playingState, [id]: isNowPlaying };
    setPlayingState(updatedState);

    const activeCount = Object.values(updatedState).filter(Boolean).length;
    onActiveCountChange(activeCount);
  };

  const handleVolumeChange = (id: string, vol: number) => {
    setVolumes({ ...volumes, [id]: vol });
    ambientEngine.setVolume(id, vol);
  };

  const handleStopAll = () => {
    ambientEngine.stopAll();
    setPlayingState({});
    onActiveCountChange(0);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-sanctuary-charcoal/40 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-4xl p-6 sm:p-8 max-w-md w-full border border-sanctuary-cardBorder shadow-cozy-lg relative">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-2xl bg-sanctuary-card hover:bg-sanctuary-cardBorder text-sanctuary-charcoalMuted transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center space-x-2.5 mb-2">
          <div className="p-2 rounded-xl bg-sanctuary-sage/20 text-sanctuary-sageDark">
            <Music className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-xl font-extrabold text-sanctuary-charcoal">
              Ambient Soundscapes
            </h3>
            <p className="text-xs text-sanctuary-charcoalMuted">
              Synthesized live with zero audio downloads required
            </p>
          </div>
        </div>

        {/* Sound tracks list */}
        <div className="space-y-3.5 my-6 max-h-[60vh] overflow-y-auto pr-1">
          {sounds.map((sound) => {
            const isPlaying = !!playingState[sound.id];
            const currentVol = volumes[sound.id] || 0.4;

            return (
              <div
                key={sound.id}
                className={`p-3.5 rounded-2xl border transition-all ${
                  isPlaying
                    ? 'bg-sanctuary-card border-sanctuary-sage/50 shadow-cozy'
                    : 'bg-sanctuary-bg/60 border-sanctuary-cardBorder hover:bg-sanctuary-card/40'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-xl ${sound.color}`}>
                      {sound.icon}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-sanctuary-charcoal">
                        {sound.name}
                      </h4>
                      <p className="text-[11px] text-sanctuary-charcoalMuted">
                        {sound.desc}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => handleToggle(sound.id)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                      isPlaying
                        ? 'bg-sanctuary-sage text-white shadow-sm'
                        : 'bg-sanctuary-card text-sanctuary-charcoal hover:bg-sanctuary-cardBorder'
                    }`}
                  >
                    {isPlaying ? 'Playing' : 'Play'}
                  </button>
                </div>

                {/* Volume slider when active */}
                {isPlaying && (
                  <div className="flex items-center space-x-2 mt-3 pt-2 border-t border-sanctuary-cardBorder/50">
                    <Volume2 className="w-3.5 h-3.5 text-sanctuary-charcoalMuted" />
                    <input
                      type="range"
                      min={0}
                      max={1}
                      step={0.05}
                      value={currentVol}
                      onChange={(e) => handleVolumeChange(sound.id, parseFloat(e.target.value))}
                      className="w-full h-1.5 bg-sanctuary-cardBorder rounded-lg appearance-none cursor-pointer accent-sanctuary-sage"
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Master Stop Button */}
        {Object.values(playingState).some(Boolean) && (
          <button
            onClick={handleStopAll}
            className="w-full py-2.5 rounded-2xl bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold text-xs border border-rose-200 flex items-center justify-center space-x-1.5 transition-colors"
          >
            <Square className="w-3.5 h-3.5 fill-current" />
            <span>Stop All Sounds</span>
          </button>
        )}
      </div>
    </div>
  );
};
