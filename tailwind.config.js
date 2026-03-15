/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        heading: ['Poppins', 'system-ui', 'sans-serif'],
      },
      colors: {
        primary: {
          DEFAULT: '#1A7F5A',
          dark: '#0F5C3F',
          light: '#E8F5F0',
        },
        cta: {
          DEFAULT: '#F5A623',
          hover: '#E09610',
        },
        text: {
          dark: '#1A2E2A',
          grey: '#6B7280',
        },
        success: '#00A651',
        error: '#D32F2F',
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
      },
    },
  },
  plugins: [],
};
