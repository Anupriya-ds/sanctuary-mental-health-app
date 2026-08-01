'use client';

import React, { useState } from 'react';
import { SanctuarySettings, getStoredSettings, saveStoredSettings } from '@/lib/storage';
import { Settings, ShieldCheck, Key, Download, Trash2, X, Check } from 'lucide-react';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onExport: () => void;
  onClearAll: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  onExport,
  onClearAll
}) => {
  const [settings, setSettings] = useState<SanctuarySettings>(getStoredSettings());
  const [savedFeedback, setSavedFeedback] = useState(false);

  if (!isOpen) return null;

  const handleSave = () => {
    saveStoredSettings(settings);
    setSavedFeedback(true);
    setTimeout(() => setSavedFeedback(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-sanctuary-charcoal/50 backdrop-blur-md animate-fade-in">
      <div className="bg-white rounded-4xl p-6 sm:p-8 max-w-md w-full border border-sanctuary-cardBorder shadow-cozy-lg relative">
        
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-2xl bg-sanctuary-card hover:bg-sanctuary-cardBorder text-sanctuary-charcoalMuted transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center space-x-2.5 mb-6">
          <div className="p-2.5 rounded-2xl bg-sanctuary-card border border-sanctuary-cardBorder text-sanctuary-charcoal">
            <Settings className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-xl font-extrabold text-sanctuary-charcoal">
              Sanctuary Settings & Privacy
            </h3>
            <p className="text-xs text-sanctuary-charcoalMuted">
              Manage your local data & API preferences
            </p>
          </div>
        </div>

        <div className="space-y-5 my-4">
          
          {/* Privacy Banner */}
          <div className="p-3.5 rounded-2xl bg-sanctuary-sageLight/50 border border-sanctuary-sage/30 flex items-center space-x-2.5 text-xs text-sanctuary-sageDark">
            <ShieldCheck className="w-5 h-5 shrink-0" />
            <span>Your journal entries never leave your browser unless an API key is explicitly configured.</span>
          </div>

          {/* Engine Selector */}
          <div className="space-y-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-sanctuary-charcoal">
              Empathy Engine Source
            </label>
            
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setSettings({ ...settings, useApi: false })}
                className={`p-3 rounded-2xl border text-xs font-bold flex flex-col items-center justify-center gap-1 transition-all ${
                  !settings.useApi
                    ? 'bg-sanctuary-sage text-white border-sanctuary-sage shadow-cozy'
                    : 'bg-sanctuary-card text-sanctuary-charcoalMuted border-sanctuary-cardBorder'
                }`}
              >
                <span>Local Privacy Engine</span>
                <span className="text-[10px] font-normal opacity-80">(Zero API Key Required)</span>
              </button>

              <button
                onClick={() => setSettings({ ...settings, useApi: true })}
                className={`p-3 rounded-2xl border text-xs font-bold flex flex-col items-center justify-center gap-1 transition-all ${
                  settings.useApi
                    ? 'bg-sanctuary-sage text-white border-sanctuary-sage shadow-cozy'
                    : 'bg-sanctuary-card text-sanctuary-charcoalMuted border-sanctuary-cardBorder'
                }`}
              >
                <span>Google Gemini API</span>
                <span className="text-[10px] font-normal opacity-80">(Custom LLM Prompting)</span>
              </button>
            </div>
          </div>

          {/* Custom API Key input if selected */}
          {settings.useApi && (
            <div className="space-y-1.5 p-3 rounded-2xl bg-sanctuary-bg border border-sanctuary-cardBorder">
              <label className="block text-xs font-semibold text-sanctuary-charcoal flex items-center gap-1">
                <Key className="w-3.5 h-3.5 text-sanctuary-sageDark" /> Gemini API Key
              </label>
              <input
                type="password"
                value={settings.apiKey}
                onChange={(e) => setSettings({ ...settings, apiKey: e.target.value })}
                placeholder="AIzaSy..."
                className="w-full rounded-xl p-2.5 bg-white border border-sanctuary-cardBorder text-xs text-sanctuary-charcoal placeholder-sanctuary-charcoalMuted/50 font-mono"
              />
              <p className="text-[10px] text-sanctuary-charcoalMuted">
                Stored in browser LocalStorage only for analyzing your entries.
              </p>
            </div>
          )}

          {/* Local Data Management */}
          <div className="pt-4 border-t border-sanctuary-cardBorder space-y-2">
            <label className="block text-xs font-bold uppercase tracking-wider text-sanctuary-charcoal">
              Private Data Controls
            </label>

            <button
              onClick={onExport}
              className="w-full py-2.5 px-4 rounded-2xl bg-sanctuary-card hover:bg-sanctuary-cardBorder/80 border border-sanctuary-cardBorder text-xs font-bold text-sanctuary-charcoal flex items-center justify-between transition-colors"
            >
              <span className="flex items-center gap-2">
                <Download className="w-4 h-4 text-sanctuary-sageDark" /> Download Journal Backup (JSON)
              </span>
              <span>Export</span>
            </button>

            <button
              onClick={() => {
                if (confirm("Are you sure you want to erase all stored Sanctuary journal entries?")) {
                  onClearAll();
                }
              }}
              className="w-full py-2.5 px-4 rounded-2xl bg-rose-50 hover:bg-rose-100 border border-rose-200 text-xs font-bold text-rose-700 flex items-center justify-between transition-colors"
            >
              <span className="flex items-center gap-2">
                <Trash2 className="w-4 h-4 text-rose-600" /> Clear All Saved Data
              </span>
              <span>Reset</span>
            </button>
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-sanctuary-cardBorder flex items-center justify-between">
          <span className="text-[11px] text-sanctuary-charcoalMuted">Sanctuary v1.0 • Privacy First</span>
          
          <button
            onClick={handleSave}
            className="px-5 py-2.5 rounded-2xl bg-sanctuary-charcoal text-white font-bold text-xs shadow-cozy hover:bg-sanctuary-charcoalMuted flex items-center gap-1.5 transition-all"
          >
            {savedFeedback ? (
              <>
                <Check className="w-4 h-4 text-emerald-400" />
                <span>Saved</span>
              </>
            ) : (
              <span>Save Settings</span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
