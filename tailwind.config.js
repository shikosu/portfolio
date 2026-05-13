/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: '#080B0F',
        surface: '#0E1318',
        'surface-2': '#161D26',
        'accent-green': '#00FF9F',
        'accent-blue': '#00B4D8',
        'accent-orange': '#FF6B00',
        text: '#E6EDF3',
        muted: '#8B949E',
      },
      fontFamily: {
        mono: ['JetBrains Mono', 'monospace'],
        sans: ['Space Grotesk', 'sans-serif'],
      },
      animation: {
        'trace': 'trace 4s linear infinite',
        'pulse-slow': 'pulse 3s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'fadeInUp': 'fadeInUp 0.6s ease forwards',
      },
      keyframes: {
        trace: {
          '0%': { 'stroke-dashoffset': '1000' },
          '100%': { 'stroke-dashoffset': '0' },
        },
        glow: {
          '0%': { 'text-shadow': '0 0 10px rgba(0,255,159,0.5)' },
          '100%': { 'text-shadow': '0 0 30px rgba(0,255,159,1), 0 0 60px rgba(0,255,159,0.5)' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      boxShadow: {
        'neon-green': '0 0 20px rgba(0,255,159,0.3)',
        'neon-blue': '0 0 20px rgba(0,180,216,0.3)',
        'card': '0 4px 24px rgba(0,0,0,0.4)',
      },
    },
  },
  plugins: [],
}
