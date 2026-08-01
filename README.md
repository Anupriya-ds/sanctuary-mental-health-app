# Sanctuary — Calm & Emotionally Intelligent Mental Health App

**Sanctuary** is a production-ready, calm, and emotionally intelligent mental health journaling and analysis application built for college students and working professionals.

![Sanctuary Banner](https://images.unsplash.com/photo-1518241353330-0f7941c2d9b5?auto=format&fit=crop&q=80&w=1200)

---

## 🌟 Key Features

1. **Voice-to-Text & Emotional Audio Analyzer**:
   - Central microphone button with real-time speech transcription via Web Speech API (`SpeechRecognition`).
   - Live acoustic parameters tracking (Speech pace, word count, energy).

2. **The "Empathy Engine" Response Layer**:
   - Deep multi-dimensional emotional state detection (Academic Burnout, Imposter Syndrome, Generalized Anxiety, Loneliness, Emotional Fatigue, Gentle Joy).
   - Formats AI responses as a warm, non-judgmental confidant (Validation, Somatic Grounding Exercise, Reflection Prompt).

3. **Google Authentication & Personalized Session**:
   - Google Sign-In with verified user profile avatar, name, and email dropdown.

4. **Interactive Emotion Journal & History**:
   - Mood timeline represented through color-coded mood bubbles rather than clinical charts.
   - 100% private local storage with JSON backup export.

5. **Somatic & Mindfulness Tools**:
   - **Guided Somatic Breathing Guide**: Visual expanding circle supporting 4-7-8 Relaxation, Box Breathing, and 3-3-3 Quick Calm.
   - **Web Audio Ambient Soundscapes**: Zero-dependency sound generator (Soft Rain, Forest Breeze, Ocean Waves, Cozy Hearth, 432Hz Solfeggio tones).
   - **Discreet Crisis Support Modal**: Accessible 988 Lifeline and crisis helplines.

---

## 🛠️ Technical Stack

- **Framework**: Next.js 14 (App Router)
- **UI & Styling**: React 18, Tailwind CSS, Lucide React icons
- **State Management & Auth**: React Context API, Web Speech API, Web Audio API
- **Deployment**: Vercel / Netlify

---

## 🚀 Local Development Quickstart

1. **Clone the repository**:
   ```bash
   git clone https://github.com/<YOUR_GITHUB_USERNAME>/sanctuary-mental-health-app.git
   cd sanctuary-mental-health-app
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run the local development server**:
   ```bash
   npm run dev
   ```

4. **Open in Browser**: Navigate to `http://localhost:3000`.

---

## ☁️ Deployment Instructions

### Deploy to Vercel (Recommended)
1. Push your code to GitHub:
   ```bash
   git remote add origin https://github.com/<YOUR_GITHUB_USERNAME>/sanctuary-mental-health-app.git
   git branch -M main
   git push -u origin main
   ```
2. Go to [Vercel.com](https://vercel.com) and click **"Add New Project"**.
3. Import your `sanctuary-mental-health-app` repository.
4. Click **Deploy**. Vercel will automatically build and deploy your application live!

---

## 🔒 Privacy First

All user journal entries are processed locally in your browser and stored in encrypted LocalStorage. No private journal content is sent to third-party databases without your explicit permission.
