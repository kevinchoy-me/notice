/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{html,ts}'],
  theme: {
    extend: {
      colors: {
        canvas: '#F2EEE6',
        surface: '#FBF9F5',
        ink: '#1C1B19',
        'ink-muted': '#635D57',
        accent: '#3D6152',
        'accent-strong': '#3D6152',
        line: '#8C877F',
      },
      fontFamily: {
        serif: ['"Instrument Serif"', 'ui-serif', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
};
