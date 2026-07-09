/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#fef7e6',
          100: '#fdebb3',
          200: '#fcdf80',
          300: '#fbd34d',
          400: '#fac71a',
          500: '#e1b000',
          600: '#af8900',
          700: '#7d6200',
          800: '#4c3b00',
          900: '#1a1400',
        },
        secondary: {
          50: '#eef2f7',
          100: '#cdd8e9',
          200: '#abbedb',
          300: '#8aa4cd',
          400: '#688abf',
          500: '#4f71a5',
          600: '#3d5880',
          700: '#2c3f5c',
          800: '#1a2637',
          900: '#090d13',
        },
        accent: {
          50: '#fdf2f0',
          100: '#f9d6d1',
          200: '#f5bab2',
          300: '#f19e93',
          400: '#ed8274',
          500: '#d16655',
          600: '#a35042',
          700: '#753a2f',
          800: '#47241c',
          900: '#190e09',
        },
        neutral: {
          50: '#faf9f7',
          100: '#f0eee9',
          200: '#e0ddd4',
          300: '#c5c0b4',
          400: '#a39d8e',
          500: '#847e6f',
          600: '#686356',
          700: '#4d4940',
          800: '#32302b',
          900: '#181715',
        },
      },
      fontFamily: {
        serif: ['Cormorant Garamond', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      spacing: {
        'section': '5rem',
        'section-sm': '3rem',
        'section-lg': '8rem',
      },
      maxWidth: {
        'container': '1280px',
        'container-sm': '1024px',
        'container-xs': '768px',
      },
      borderRadius: {
        'button': '0.375rem',
      },
      transitionDuration: {
        'DEFAULT': '300ms',
      },
    },
  },
  plugins: [],
}
