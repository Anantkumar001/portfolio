/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f5f0ff',
          100: '#ede4ff',
          200: '#dac2ff',
          300: '#c7a1ff',
          400: '#ba9eff', // Our main neon purple primary
          500: '#a27cff',
          600: '#8455ef',
          700: '#6e3bd7',
          800: '#4c2699',
          900: '#370086',
          950: '#2b006e',
        },
        secondary: {
          400: '#65e1ff',
          500: '#53ddfc', // Neon blue secondary
          600: '#48d4f3',
          700: '#40ceed',
          800: '#00687a',
          900: '#004b58',
        },
        tertiary: {
          500: '#ec63ff', // Pink tertiary
          600: '#de4bf4',
        },
        dark: {
          50: '#2c2b32',
          100: '#25252b',
          200: '#1f1f25',
          300: '#19191e', // surface container
          400: '#131317', // surface container low
          500: '#0e0e12', // primary background
          600: '#0a0a0d',
          700: '#050507',
          800: '#000000',
          900: '#000000',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'slide-up': 'slideUp 0.5s ease-out',
        'fade-in': 'fadeIn 0.8s ease-out',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 20px rgba(186, 158, 255, 0.4)' },
          '100%': { boxShadow: '0 0 40px rgba(83, 221, 252, 0.6)' },
        },
        slideUp: {
          '0%': { transform: 'translateY(30px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'neon-gradient': 'linear-gradient(135deg, #ba9eff 0%, #53ddfc 100%)',
      },
      backdropBlur: {
        md: '12px',
        lg: '20px',
      },
      borderRadius: {
        'xl': '1.5rem',
        '2xl': '2rem',
      }
    },
  },
  plugins: [],
}
