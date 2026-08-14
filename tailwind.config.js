/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        espresso:   '#1A0A00',
        terracotta: '#C4622D',
        clay:       '#7B3F1E',
        cream:      '#F5D49A',
        chocolate:  '#3D1A00',
        ember:      '#E8874A',
        steam:      '#F0E6D3',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        body:    ['Inter', 'sans-serif'],
        hindi:   ['"Noto Sans Devanagari"', 'sans-serif'],
      },
      animation: {
        'float':       'float 3s ease-in-out infinite',
        'steam1':      'steam 2.5s ease-out infinite',
        'steam2':      'steam 2.5s ease-out infinite 0.8s',
        'steam3':      'steam 2.5s ease-out infinite 1.6s',
        'spin-slow':   'spin 8s linear infinite',
        'pulse-glow':  'pulseGlow 2s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-16px)' },
        },
        steam: {
          '0%':   { opacity: '0',   transform: 'translateY(0) scaleX(1)' },
          '30%':  { opacity: '0.6', transform: 'translateY(-20px) scaleX(1.2)' },
          '100%': { opacity: '0',   transform: 'translateY(-60px) scaleX(0.8)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(196,98,45,0.4)' },
          '50%':      { boxShadow: '0 0 60px rgba(196,98,45,0.9)' },
        },
      },
    },
  },
  plugins: [],
}