import { JournalEntry } from './empathyEngine';

const STORAGE_KEY = 'sanctuary_journal_entries_v1';
const SETTINGS_KEY = 'sanctuary_settings_v1';

export interface SanctuarySettings {
  useApi: boolean;
  apiKey: string;
  apiProvider: 'gemini' | 'openai';
  enableAmbientSounds: boolean;
  dailyReminder: boolean;
}

const DEFAULT_SETTINGS: SanctuarySettings = {
  useApi: false,
  apiKey: '',
  apiProvider: 'gemini',
  enableAmbientSounds: true,
  dailyReminder: false,
};

const INITIAL_MOCK_ENTRIES: JournalEntry[] = [
  {
    id: 'mock-1',
    date: new Date(Date.now() - 86400000 * 2).toISOString(),
    timestamp: Date.now() - 86400000 * 2,
    rawTranscript: "I spent 6 hours in the library trying to finish my capstone project draft and I still feel so far behind. Everyone else seems to have their results together while I keep running into bugs.",
    analysis: {
      primaryEmotion: "Academic & Professional Burnout",
      secondaryEmotions: ["Imposter Syndrome", "Restless Overthinking"],
      intensity: 7,
      moodColor: "#D98880",
      badgeBgClass: "bg-rose-100",
      badgeTextClass: "text-rose-800",
      empathyValidation: "It sounds like you are carrying a tremendously heavy load right now. Please hear this clearly: your productivity does not dictate your human worth. Constant deadlines and expectations can make your brain feel like it's running on fumes.",
      groundingExercise: {
        title: "4-7-8 De-escalation Breath",
        category: "Somatic Calm",
        instructions: "Inhale gently for 4s, hold for 7s, exhale slowly for 8s.",
        duration: "2 Minutes",
        type: "breathing"
      },
      reflectionPrompt: "What is one small task you can permission yourself to step away from today without feeling guilty?",
      toneSummary: "Warm, calming, unburdening",
      timestamp: "04:15 PM"
    },
    userNotes: "Tried the 4-7-8 breathing before bed, helped ease my racing heart."
  },
  {
    id: 'mock-2',
    date: new Date(Date.now() - 86400000 * 1).toISOString(),
    timestamp: Date.now() - 86400000 * 1,
    rawTranscript: "Had a morning coffee by the quiet park bench before my first meeting. It felt so nice to hear the morning breeze and not look at my phone for 20 minutes.",
    analysis: {
      primaryEmotion: "Gentle Joy & Gratitude",
      secondaryEmotions: ["Quiet Vulnerability"],
      intensity: 4,
      moodColor: "#8A9A86",
      badgeBgClass: "bg-emerald-100",
      badgeTextClass: "text-emerald-800",
      empathyValidation: "It brings so much warmth to hear this moment of peace and light in your words. Pausing to honor and savour moments of contentment is a profound act of self-care.",
      groundingExercise: {
        title: "Savoring & Anchoring the Good",
        category: "Mindful Joy",
        instructions: "Close your eyes for 30s and let the warmth of this gratitude settle into your chest.",
        duration: "1 Minute",
        type: "reframing"
      },
      reflectionPrompt: "What made this moment feel so sweet, and how can you invite more of this quiet lightness into your week?",
      toneSummary: "Joyful, gentle, celebratory",
      timestamp: "09:30 AM"
    }
  }
];

export function getStoredEntries(): JournalEntry[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      // Seed with initial mock entries for a cozy initial experience
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_MOCK_ENTRIES));
      return INITIAL_MOCK_ENTRIES;
    }
    return JSON.parse(raw);
  } catch (err) {
    console.error('Error reading sanctuary storage:', err);
    return [];
  }
}

export function saveEntryToStorage(entry: JournalEntry): JournalEntry[] {
  const current = getStoredEntries();
  const updated = [entry, ...current];
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch (err) {
    console.error('Error saving to sanctuary storage:', err);
  }
  return updated;
}

export function deleteEntryFromStorage(id: string): JournalEntry[] {
  const current = getStoredEntries();
  const updated = current.filter(e => e.id !== id);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch (err) {
    console.error('Error deleting sanctuary entry:', err);
  }
  return updated;
}

export function clearAllStoredEntries(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(STORAGE_KEY);
}

export function exportEntriesJSON(): void {
  const entries = getStoredEntries();
  const blob = new Blob([JSON.stringify(entries, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `sanctuary_journal_backup_${new Date().toISOString().split('T')[0]}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

export function getStoredSettings(): SanctuarySettings {
  if (typeof window === 'undefined') return DEFAULT_SETTINGS;
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    return raw ? JSON.parse(raw) : DEFAULT_SETTINGS;
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function saveStoredSettings(settings: SanctuarySettings): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
}
