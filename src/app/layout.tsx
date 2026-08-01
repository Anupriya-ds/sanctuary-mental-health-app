import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Sanctuary — Calm & Intelligent Mental Health Journal',
  description: 'A calm, emotionally intelligent mental health journaling and analysis app for college students and working professionals.',
  keywords: ['mental health', 'emotional intelligence', 'voice journal', 'mindfulness', 'calm ui', 'empathy engine'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen bg-sanctuary-bg text-sanctuary-charcoal selection:bg-sanctuary-sageLight selection:text-sanctuary-sageDark">
        {children}
      </body>
    </html>
  );
}
