/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Inter"', 'ui-sans-serif', 'system-ui'],
      },
      colors: {
        pitch: {
          light: '#0f5132',
          dark: '#052e16',
        },
        brand: {
          blue: '#0ea5e9',
          indigo: '#4338ca',
        },
      },
      backgroundImage: {
        'radial-glow': 'radial-gradient(circle at top, rgba(63,131,248,0.25), transparent 55%)',
      },
      boxShadow: {
        card: '0 20px 45px -24px rgba(15,118,110,0.55)',
      },
    },
  },
  plugins: [],
}
