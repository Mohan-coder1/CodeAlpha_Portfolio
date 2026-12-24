/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      colors: {
        obsidian: {
          950: '#04060D',
          900: '#070B16',
          800: '#0D1426',
          700: '#131D36',
        },
        cyanGlow: '#22D3EE',
        indigoGlow: '#818CF8',
        violetGlow: '#A855F7',
      },
      boxShadow: {
        glass: '0 8px 32px rgba(2, 6, 23, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.06)',
        neonCyan: '0 0 28px rgba(34, 211, 238, 0.28)',
        neonViolet: '0 0 28px rgba(129, 140, 248, 0.28)',
      },
      animation: {
        'pulse-slow': 'pulse 5s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-slow': 'spin 24s linear infinite',
      },
    },
  },
  plugins: [],
};
