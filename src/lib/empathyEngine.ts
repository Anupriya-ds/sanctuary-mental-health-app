export interface GroundingExercise {
  title: string;
  category: string;
  instructions: string;
  duration: string;
  type: 'breathing' | 'sensory' | 'reframing' | 'journal_prompt';
}

export interface EmpathyAnalysisResult {
  primaryEmotion: string;
  secondaryEmotions: string[];
  intensity: number; // 1-10 scale
  moodColor: string;
  badgeBgClass: string;
  badgeTextClass: string;
  empathyValidation: string;
  groundingExercise: GroundingExercise;
  reflectionPrompt: string;
  toneSummary: string;
  timestamp: string;
}

export interface JournalEntry {
  id: string;
  date: string;
  timestamp: number;
  rawTranscript: string;
  analysis: EmpathyAnalysisResult;
  userNotes?: string;
  audioDurationSec?: number;
}

/**
 * Heuristic Empathy Engine - Analyzes input speech/text for deep emotional states
 * tailored to college students and working professionals.
 */
export function analyzeEmotionalState(text: string): EmpathyAnalysisResult {
  const lower = text.toLowerCase();

  // Emotion Keyword Scanners
  const scoreBurnout = countMatches(lower, [
    'exam', 'test', 'deadline', 'assignment', 'grade', 'studying', 'professor', 
    'project', 'workload', 'overworked', 'gpa', 'fail', 'too much work', 'behind',
    'midterm', 'final', 'homework', 'overtime', 'deliverables', 'burnout'
  ]);

  const scoreImposter = countMatches(lower, [
    'imposter', 'fraud', 'not good enough', 'inadequate', 'everyone else', 'compare',
    'smart enough', 'belong', 'deserve', 'fake', 'fooling', 'admitted by mistake',
    'doubt myself', 'not capable'
  ]);

  const scoreAnxiety = countMatches(lower, [
    'anxious', 'anxiety', 'panic', 'racing', 'what if', 'scared', 'nervous',
    'overwhelmed', 'chest tight', 'fear', 'terrified', 'shaky', 'can\'t stop thinking',
    'stressing', 'stressed', 'worry', 'worried'
  ]);

  const scoreLoneliness = countMatches(lower, [
    'lonely', 'alone', 'no friends', 'isolated', 'left out', 'nobody', 'understand me',
    'missing home', 'disconnected', 'unconnected', 'by myself', 'no one talks to me'
  ]);

  const scoreFatigue = countMatches(lower, [
    'tired', 'exhausted', 'drained', 'no energy', 'numb', 'heavy', 'can\'t get out of bed',
    'sleepy', 'fatigue', 'run down', 'emptied', 'sleep'
  ]);

  const scoreJoy = countMatches(lower, [
    'happy', 'peaceful', 'grateful', 'proud', 'accomplished', 'good day', 'calm',
    'content', 'joy', 'excited', 'smiled', 'warm', 'relieved', 'great'
  ]);

  // Determine Primary Emotion
  const scores = [
    { emotion: 'Academic & Professional Burnout', score: scoreBurnout, color: '#D98880', bg: 'bg-rose-100', text: 'text-rose-800' },
    { emotion: 'Imposter Syndrome', score: scoreImposter, color: '#9B8AA4', bg: 'bg-purple-100', text: 'text-purple-800' },
    { emotion: 'Generalized Anxiety & Overthinking', score: scoreAnxiety, color: '#E5C494', bg: 'bg-amber-100', text: 'text-amber-800' },
    { emotion: 'Loneliness & Isolation', score: scoreLoneliness, color: '#88A3B6', bg: 'bg-sky-100', text: 'text-sky-800' },
    { emotion: 'Emotional Fatigue', score: scoreFatigue, color: '#A0A0A0', bg: 'bg-slate-100', text: 'text-slate-800' },
    { emotion: 'Gentle Joy & Gratitude', score: scoreJoy, color: '#8A9A86', bg: 'bg-emerald-100', text: 'text-emerald-800' },
  ];

  scores.sort((a, b) => b.score - a.score);

  let primary = scores[0];
  if (primary.score === 0) {
    // Default fallback if no heavy keywords are matched
    primary = {
      emotion: 'Reflective Processing',
      score: 1,
      color: '#8A9A86',
      bg: 'bg-emerald-50',
      text: 'text-emerald-800'
    };
  }

  // Determine intensity on 1-10 scale based on word count & urgency markers
  const intensity = Math.min(10, Math.max(2, Math.round(
    (text.length / 50) + (primary.score * 2) + (lower.includes('!') ? 1 : 0)
  )));

  // Extract secondary emotions
  const secondaryEmotions = scores
    .filter(s => s.emotion !== primary.emotion && s.score > 0)
    .map(s => s.emotion);

  if (secondaryEmotions.length === 0) {
    secondaryEmotions.push('Quiet Vulnerability');
  }

  // Construct structured empathetic response
  const empathyResponseMap: Record<string, {
    validation: string;
    grounding: GroundingExercise;
    reflectionPrompt: string;
    tone: string;
  }> = {
    'Academic & Professional Burnout': {
      validation: "It sounds like you are carrying a tremendously heavy load right now. Please hear this clearly: your productivity does not dictate your human worth. Constant deadlines and expectations can make your brain feel like it's running on fumes, and it is completely natural to feel exhausted.",
      grounding: {
        title: "4-7-8 De-escalation Breath",
        category: "Somatic Calm",
        instructions: "Inhale gently through your nose for 4 seconds, hold peacefully for 7 seconds, and exhale slowly through your mouth with a soft sigh for 8 seconds. Repeat 4 cycles.",
        duration: "2 Minutes",
        type: "breathing"
      },
      reflectionPrompt: "What is one small task you can permission yourself to put down or step away from today without feeling guilty?",
      tone: "Warm, calming, unburdening"
    },
    'Imposter Syndrome': {
      validation: "Thank you for sharing such an honest feeling. That quiet voice telling you that you don't belong or aren't good enough is a very convincing liar. The fact that you care so deeply proves your sincerity, not a lack of capability.",
      grounding: {
        title: "5-4-3-2-1 Grounding Anchor",
        category: "Cognitive Re-centering",
        instructions: "Look around your space and silently name: 5 objects you can see, 4 textures you can touch, 3 quiet sounds around you, 2 scents, and 1 gentle truth about yourself.",
        duration: "3 Minutes",
        type: "sensory"
      },
      reflectionPrompt: "If a dear friend came to you with these exact self-doubts, what compassionate truth would you remind them of?",
      tone: "Reassuring, validating, empowering"
    },
    'Generalized Anxiety & Overthinking': {
      validation: "I hear how noisy and overwhelming your mind feels in this moment. Racing thoughts can make the present moment feel chaotic, but you are safe right now in this exact second.",
      grounding: {
        title: "Tactile Horizon Breath",
        category: "Nervous System Softening",
        instructions: "Place one hand softly over your heart and the other on your abdomen. Feel the steady rhythm of your breathing anchor you directly into your body.",
        duration: "3 Minutes",
        type: "breathing"
      },
      reflectionPrompt: "Which part of this situation is actually within your hands right now, and which part can you gently surrender for tomorrow?",
      tone: "Soothing, gentle, stabilizing"
    },
    'Loneliness & Isolation': {
      validation: "Feeling unseen or isolated can create such a quiet ache inside. Even in a crowded campus or busy workplace, feeling disconnected is a real, heavy experience. You are not wrong or flawed for desiring meaningful connection.",
      grounding: {
        title: "Self-Compassion Hug & Warmth",
        category: "Emotional Comfort",
        instructions: "Wrap your arms around your shoulders, take a slow deep breath, and offer yourself the warm hug you've been waiting to receive from someone else.",
        duration: "2 Minutes",
        type: "reframing"
      },
      reflectionPrompt: "What is one micro-connection (a soft smile to a barista, a quick message to an old friend) that might feel gentle today?",
      tone: "Kind, companionable, comforting"
    },
    'Emotional Fatigue': {
      validation: "Your energy feels depleted, and that is a completely valid cue from your mind and body asking for rest. You don't have to fix everything right now, nor do you have to have all the answers.",
      grounding: {
        title: "Box Breathing for Restoration",
        category: "Restful Balance",
        instructions: "Breathe in for 4 seconds, hold for 4 seconds, breathe out for 4 seconds, hold empty for 4 seconds. Let each corner of the box rest easy.",
        duration: "3 Minutes",
        type: "breathing"
      },
      reflectionPrompt: "How can you nourish yourself in the next hour with zero expectation of productivity?",
      tone: "Soft, restful, gentle"
    },
    'Gentle Joy & Gratitude': {
      validation: "It brings so much warmth to hear this moment of peace and light in your words. Pausing to honor and savour moments of contentment is a profound act of self-care.",
      grounding: {
        title: "Savoring & Anchoring the Good",
        category: "Mindful Joy",
        instructions: "Close your eyes for 30 seconds and let the warmth of this gratitude settle into your chest. Notice where in your body this joy feels soft.",
        duration: "1 Minute",
        type: "reframing"
      },
      reflectionPrompt: "What made this moment feel so sweet, and how can you invite more of this quiet lightness into your week?",
      tone: "Joyful, gentle, celebratory"
    },
    'Reflective Processing': {
      validation: "Thank you for taking the time to pause and speak your mind today. Giving voice to your internal narrative is a beautiful way to process life's subtle shifts.",
      grounding: {
        title: "Mindful Presence Breath",
        category: "Daily Reflection",
        instructions: "Take 3 deep, intentional breaths. With each exhale, release the tension held in your neck and shoulders.",
        duration: "2 Minutes",
        type: "breathing"
      },
      reflectionPrompt: "What is one gentle word of encouragement you'd like to hold onto for the remainder of today?",
      tone: "Warm, attentive, grounding"
    }
  };

  const responseTemplate = empathyResponseMap[primary.emotion] || empathyResponseMap['Reflective Processing'];

  return {
    primaryEmotion: primary.emotion,
    secondaryEmotions,
    intensity,
    moodColor: primary.color,
    badgeBgClass: primary.bg,
    badgeTextClass: primary.text,
    empathyValidation: responseTemplate.validation,
    groundingExercise: responseTemplate.grounding,
    reflectionPrompt: responseTemplate.reflectionPrompt,
    toneSummary: responseTemplate.tone,
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  };
}

function countMatches(text: string, keywords: string[]): number {
  let count = 0;
  for (const word of keywords) {
    if (text.includes(word)) {
      count++;
    }
  }
  return count;
}
