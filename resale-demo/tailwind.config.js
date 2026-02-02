/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Pentatonic Design System
        'pent-black': '#171717',
        'pent-white': '#FFFFFF',
        'pent-grey-light': '#FAFAFA',
        'pent-grey-medium': '#A9A9A9',
        'pent-mint': '#00FBA9',
        'pent-coral': '#FF4C00',
        'pent-blue': '#3941EB',
        // Ralph Lauren
        'rl-dark': '#2A2A2A',
        'rl-light': '#F5F5F5',
        'rl-blue': '#4A90E2',
      },
      fontFamily: {
        'atkinson': ['"Atkinson Hyperlegible"', '-apple-system', 'sans-serif'],
        'rl-serif': ['Georgia', 'Times New Roman', 'serif'],
      },
      fontSize: {
        // Pentatonic Typography Scale (golden ratio 1.618)
        'pent-h1': ['59px', { lineHeight: '1.1', fontWeight: '300' }],
        'pent-h2': ['37px', { lineHeight: '1.1', fontWeight: '300' }],
        'pent-h3': ['23px', { lineHeight: '1.1', fontWeight: '300' }],
        'pent-body-lg': ['23px', { lineHeight: '1.4', fontWeight: '300' }],
        'pent-body': ['14px', { lineHeight: '1.4', fontWeight: '300' }],
        'pent-caption': ['14px', { lineHeight: '1.4', fontWeight: '300' }],
      },
      spacing: {
        // 8px grid system
        '0.5': '4px',
        '1': '8px',
        '2': '16px',
        '3': '24px',
        '4': '32px',
        '6': '48px',
        '8': '64px',
        '10': '80px',
      },
      borderRadius: {
        'pent-sm': '8px',
        'pent-md': '16px',
        'pent-full': '9999px',
      },
    },
  },
  plugins: [],
}
