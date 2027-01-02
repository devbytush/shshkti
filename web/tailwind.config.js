/** @type {import('tailwindcss').Config} */
export default {
  future: {
    hoverOnlyWhenSupported: true,
  },
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        berry: {
          950: '#3B0A24',
          800: '#7A1B49',
        },
        rose: {
          600: '#B02A63',
          500: '#D63F7D',
          100: '#FCE4EC',
          50: '#FFF4F7',
        },
        marigold: {
          500: '#E8A100',
          100: '#FFF1CC',
        },
        teal: {
          600: '#0F766E',
          400: '#2BB3A3',
          100: '#D9F0EC',
          50: '#E6F4F1',
        },
        ink: '#2A1620',
        muted: '#6B5560',
        line: '#EBD9DE',
        page: '#FFF9F5',
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', '"Bricolage Fallback"', '"Plus Jakarta Sans"', '"Noto Sans Devanagari"', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', '"Plus Jakarta Fallback"', '"Noto Sans Devanagari"', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        control: '12px',
        card: '20px',
      },
    },
  },
  plugins: [],
};
