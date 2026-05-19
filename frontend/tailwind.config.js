export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Poppins', 'sans-serif'],
      },
      colors: {
        primary: '#E11D48',
        secondary: '#111827',
        accent: '#F59E0B',
        canvas: '#F9FAFB',
        ink: '#1F2937',
      },
      boxShadow: {
        soft: '0 20px 60px rgba(17, 24, 39, 0.12)',
      },
    },
  },
  plugins: [],
};

