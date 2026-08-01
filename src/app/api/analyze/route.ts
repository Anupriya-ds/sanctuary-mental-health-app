import { NextRequest, NextResponse } from 'next/server';
import { analyzeEmotionalState } from '@/lib/empathyEngine';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { text, apiKey, apiProvider } = body;

    if (!text || typeof text !== 'string' || text.trim().length === 0) {
      return NextResponse.json({ error: 'Text prompt is required.' }, { status: 400 });
    }

    // If user provided Gemini/OpenAI API key or env var is present, attempt LLM call
    const activeKey = apiKey || process.env.GEMINI_API_KEY || process.env.OPENAI_API_KEY;

    if (activeKey && apiProvider === 'gemini') {
      try {
        const prompt = `You are Sanctuary, a compassionate, empathetic mental health confidant for college students and working professionals.
Analyze the following user audio transcript or journal entry:
"${text}"

Respond strictly in JSON format with these exact keys:
{
  "primaryEmotion": "e.g. Academic Burnout | Imposter Syndrome | Generalized Anxiety | Loneliness | Emotional Fatigue | Gentle Joy",
  "secondaryEmotions": ["Array of 1-2 secondary emotional nuances"],
  "intensity": 7, // Integer 1-10
  "moodColor": "#D98880", // Hex color
  "badgeBgClass": "bg-rose-100",
  "badgeTextClass": "text-rose-800",
  "empathyValidation": "Warm, non-judgmental validation (2-3 sentences)",
  "groundingExercise": {
    "title": "Exercise Name",
    "category": "Exercise Category",
    "instructions": "Clear step by step instructions",
    "duration": "2 Minutes",
    "type": "breathing" // breathing | sensory | reframing
  },
  "reflectionPrompt": "A gentle reflection question",
  "toneSummary": "3-word tone summary"
}`;

        const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${activeKey}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: { responseMimeType: 'application/json' }
          })
        });

        if (res.ok) {
          const data = await res.json();
          const jsonText = data.candidates?.[0]?.content?.parts?.[0]?.text;
          if (jsonText) {
            const parsed = JSON.parse(jsonText);
            return NextResponse.json({
              ...parsed,
              timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            });
          }
        }
      } catch (err) {
        console.warn('Gemini API call failed, falling back to local empathy engine:', err);
      }
    }

    // Fallback or default: Fast, reliable, local Heuristic Empathy Engine
    const analysis = analyzeEmotionalState(text);
    return NextResponse.json(analysis);
  } catch (error) {
    console.error('Error in analyze API route:', error);
    return NextResponse.json({ error: 'Internal server error analyzing emotional state' }, { status: 500 });
  }
}
