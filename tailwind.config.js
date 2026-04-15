/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'bg-dark': '#0f1115',
        'bg-card': 'rgba(30, 33, 39, 0.7)',
        'accent-amber': '#f59e0b',
        'accent-amber-hover': '#d97706',
        'text-primary': '#f3f4f6',
        'text-secondary': '#9ca3af',
        'text-muted': '#6b7280',
        'border-color': 'rgba(255, 255, 255, 0.08)',
        'glass-bg': 'rgba(255, 255, 255, 0.03)',
        'glass-border': 'rgba(255, 255, 255, 0.1)',
        'white-3': 'rgba(255, 255, 255, 0.03)',
        'white-5': 'rgba(255, 255, 255, 0.05)',
        'white-8': 'rgba(255, 255, 255, 0.08)',
        'white-10': 'rgba(255, 255, 255, 0.1)',
        'white-15': 'rgba(255, 255, 255, 0.15)',
        'white-20': 'rgba(255, 255, 255, 0.20)',
        'black-20': 'rgba(0, 0, 0, 0.2)',
        'black-85': 'rgba(0, 0, 0, 0.85)',
        'solid-card': '#1e2127',
        'green-glow': '#4ade80',
        'red-glow': '#f87171',
        'blue-accent': '#60a5fa',
        'purple-accent': '#818cf8',
        'teal-accent': '#34d399',
        'yellow-accent': '#fbbf24',
        'slate-accent': '#94a3b8',
        'amber-10': 'rgba(245, 158, 11, 0.1)',
        'amber-20': 'rgba(245, 158, 11, 0.2)',
        'amber-30': 'rgba(245, 158, 11, 0.3)',
        'amber-05': 'rgba(245, 158, 11, 0.05)',
        'green-10': 'rgba(34, 197, 94, 0.1)',
        'green-20': 'rgba(34, 197, 94, 0.2)',
        'red-10': 'rgba(239, 68, 68, 0.1)',
        'blue-10': 'rgba(96, 165, 250, 0.1)',
        'blue-30': 'rgba(96, 165, 250, 0.3)',
        'purple-10': 'rgba(129, 140, 248, 0.1)',
        'teal-10': 'rgba(52, 211, 153, 0.1)',
        'yellow-10': 'rgba(251, 191, 36, 0.1)',
        'slate-10': 'rgba(148, 163, 184, 0.1)',
      },
      width: {
        'sidebar': '260px',
      },
      minWidth: {
        'sidebar': '260px',
      },
      maxWidth: {
        'sidebar': '260px',
      },
      backdropBlur: {
        'glass': '12px',
      },
      backgroundImage: {
        'primary-gradient': 'linear-gradient(135deg, #60a5fa 0%, #a78bfa 100%)',
        'gradient-text': 'linear-gradient(135deg, #fff 0%, #f59e0b 100%)',
      },
      keyframes: {
        fadeIn: {
          'from': { opacity: '0' },
          'to': { opacity: '1' },
        },
        slideUp: {
          'from': { transform: 'translateY(20px)', opacity: '0' },
          'to': { transform: 'translateY(0)', opacity: '1' },
        },
        slideIn: {
          'from': { opacity: '0', transform: 'translateY(-10px)' },
          'to': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-in': 'fadeIn 0.2s ease-out',
        'slide-up': 'slideUp 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        'slide-in': 'slideIn 0.2s ease-out',
      },
      fontFamily: {
        inter: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
        outfit: ['Outfit', 'sans-serif'],
      },
      boxShadow: {
        'modal': '0 40px 100px -20px rgba(0, 0, 0, 0.8)',
        'dropdown': '0 20px 40px -10px rgba(0, 0, 0, 0.7)',
        'amber-glow': '0 4px 12px rgba(245, 158, 11, 0.3)',
        'blue-glow': '0 4px 12px rgba(96, 165, 250, 0.3)',
        'red-glow': '0 0 8px #f87171',
        'card-hover': '0 10px 30px -10px rgba(0, 0, 0, 0.5)',
        'amber-focus': '0 0 0 4px rgba(245, 158, 11, 0.1)',
      },
      transitionTimingFunction: {
        'smooth': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
    },
  },
  plugins: [],
}
