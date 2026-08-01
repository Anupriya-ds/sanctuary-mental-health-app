/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        sanctuary: {
          bg: "#F8FAFC",
          card: "#FFFFFF",
          cardBorder: "#E2E8F0",
          primary: "#4F46E5",
          primaryDark: "#4338CA",
          primaryLight: "#EEF2FF",
          teal: "#0D9488",
          tealDark: "#0F766E",
          tealLight: "#F0FDFA",
          emerald: "#10B981",
          emeraldLight: "#ECFDF5",
          rose: "#F43F5E",
          roseLight: "#FFF1F2",
          charcoal: "#0F172A",
          charcoalMuted: "#64748B",
          amber: "#F59E0B",
          amberLight: "#FEF3C7",
          sky: "#0284C7",
          skyLight: "#F0F9FF",
          purple: "#9333EA",
          purpleLight: "#FAF5FF",
        },
      },
      fontFamily: {
        sans: ["Inter", "Plus Jakarta Sans", "system-ui", "sans-serif"],
      },
      borderRadius: {
        'xl': '12px',
        '2xl': '16px',
        '3xl': '24px',
        '4xl': '32px',
      },
      boxShadow: {
        'pro': '0 4px 20px -2px rgba(15, 23, 42, 0.05), 0 2px 6px -1px rgba(15, 23, 42, 0.02)',
        'pro-lg': '0 12px 32px -4px rgba(15, 23, 42, 0.08), 0 4px 12px -2px rgba(15, 23, 42, 0.03)',
        'glow-primary': '0 0 25px rgba(79, 70, 229, 0.25)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'breathe-circle': 'breathe 8s ease-in-out infinite',
        'float-gentle': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        breathe: {
          '0%, 100%': { transform: 'scale(1)', opacity: '0.85' },
          '50%': { transform: 'scale(1.3)', opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-4px)' },
        },
      }
    },
  },
  plugins: [],
};
