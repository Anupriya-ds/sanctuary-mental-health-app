'use client';

import React, { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { HeartHandshake, Wind, Music, ShieldCheck, Settings, LifeBuoy, LogOut, ChevronDown, User } from 'lucide-react';

interface NavbarProps {
  onOpenBreathing: () => void;
  onOpenSounds: () => void;
  onOpenSupport: () => void;
  onOpenSettings: () => void;
  activeSoundsCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenBreathing,
  onOpenSounds,
  onOpenSupport,
  onOpenSettings,
  activeSoundsCount
}) => {
  const { user, isAuthenticated, loginWithGoogle, logout } = useAuth();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-white/90 border-b border-slate-200/80 transition-all duration-300 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
        
        {/* Brand Logo */}
        <div className="flex items-center space-x-3 group cursor-pointer">
          <div className="w-10 h-10 rounded-2xl bg-indigo-600/10 border border-indigo-600/30 flex items-center justify-center text-indigo-600 group-hover:scale-105 transition-transform duration-300 shadow-sm">
            <HeartHandshake className="w-5 h-5 text-indigo-600" />
          </div>
          <div>
            <h1 className="text-xl font-black text-slate-900 tracking-tight flex items-center gap-1.5">
              Sanctuary
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">
                PRO
              </span>
            </h1>
            <p className="text-xs text-slate-500 font-medium">Empathetic Mental Intelligence</p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center space-x-2 sm:space-x-3">
          
          {/* Breathing Guide Button */}
          <button
            onClick={onOpenBreathing}
            className="flex items-center space-x-1.5 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200/80 text-slate-800 text-xs sm:text-sm font-semibold border border-slate-200 transition-all duration-200 shadow-sm hover:-translate-y-0.5"
            title="Open Interactive Breathing Guide"
          >
            <Wind className="w-4 h-4 text-indigo-600 animate-pulse-slow" />
            <span className="hidden md:inline">Breathe</span>
          </button>

          {/* Ambient Soundscapes Button */}
          <button
            onClick={onOpenSounds}
            className={`relative flex items-center space-x-1.5 px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-all duration-200 shadow-sm hover:-translate-y-0.5 ${
              activeSoundsCount > 0 
                ? 'bg-indigo-600 text-white border-indigo-600' 
                : 'bg-slate-100 hover:bg-slate-200/80 text-slate-800 border-slate-200'
            }`}
            title="Toggle Ambient Soundscapes"
          >
            <Music className={`w-4 h-4 ${activeSoundsCount > 0 ? 'animate-bounce' : 'text-slate-500'}`} />
            <span className="hidden md:inline">Sounds</span>
            {activeSoundsCount > 0 && (
              <span className="ml-1 w-4 h-4 rounded-full bg-white text-indigo-600 text-[10px] font-bold flex items-center justify-center">
                {activeSoundsCount}
              </span>
            )}
          </button>

          {/* Crisis Support Button */}
          <button
            onClick={onOpenSupport}
            className="p-2 rounded-xl bg-rose-50 text-rose-700 hover:bg-rose-100 border border-rose-200 transition-all duration-200 shadow-sm hover:scale-105"
            title="Crisis Support & Grounding Helplines"
          >
            <LifeBuoy className="w-4 h-4" />
          </button>

          {/* Settings Button */}
          <button
            onClick={onOpenSettings}
            className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200/80 text-slate-700 border border-slate-200 transition-all duration-200 shadow-sm hover:rotate-45"
            title="Settings & Privacy"
          >
            <Settings className="w-4 h-4 text-slate-600" />
          </button>

          {/* Google Authentication Control */}
          {isAuthenticated && user ? (
            <div className="relative">
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="flex items-center space-x-2 p-1.5 pl-2.5 rounded-xl bg-slate-100 hover:bg-slate-200/70 border border-slate-200 transition-all"
              >
                <img
                  src={user.picture}
                  alt={user.name}
                  className="w-6 h-6 rounded-full object-cover border border-indigo-500"
                />
                <span className="text-xs font-bold text-slate-800 hidden sm:inline max-w-[100px] truncate">
                  {user.name.split(' ')[0]}
                </span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-500" />
              </button>

              {/* User Menu Dropdown */}
              {isDropdownOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl border border-slate-200 shadow-pro-lg py-2 z-50 animate-fade-in">
                  <div className="px-3.5 py-2 border-b border-slate-100">
                    <p className="text-xs font-bold text-slate-900">{user.name}</p>
                    <p className="text-[11px] text-slate-500 truncate">{user.email}</p>
                    <span className="inline-flex items-center gap-1 mt-1 text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                      <ShieldCheck className="w-3 h-3 text-emerald-600" /> Google Verified
                    </span>
                  </div>

                  <button
                    onClick={() => {
                      logout();
                      setIsDropdownOpen(false);
                    }}
                    className="w-full text-left px-3.5 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50 flex items-center space-x-2 transition-colors mt-1"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Sign Out</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button
              onClick={loginWithGoogle}
              className="flex items-center space-x-2 px-3.5 py-2 rounded-xl bg-white hover:bg-slate-50 text-slate-800 text-xs font-bold border border-slate-300 shadow-sm transition-all duration-200 hover:-translate-y-0.5"
            >
              {/* Official Google SVG Logo */}
              <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
                />
                <path
                  fill="#34A853"
                  d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.29v3.15C3.26 21.3 7.31 24 12 24z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.29C.47 8.2.0 10.05.0 12s.47 3.8 1.29 5.42l3.99-3.15z"
                />
                <path
                  fill="#EA4335"
                  d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.58l3.99 3.15c.95-2.83 3.6-4.98 6.72-4.98z"
                />
              </svg>
              <span className="hidden sm:inline">Sign in with Google</span>
              <span className="sm:hidden">Google</span>
            </button>
          )}

        </div>
      </div>
    </header>
  );
};
