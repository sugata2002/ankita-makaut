/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#0A0A0A',
          soft: '#121212',
          card: '#171717',
          line: '#242424'
        },
        bone: '#F5F2EC',
        mist: '#9C9C94',
        raw: {
          DEFAULT: '#E11D2A',
          dark: '#B0121D',
          glow: '#FF4D55'
        }
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Manrope', 'Inter', 'system-ui', 'sans-serif']
      },
      letterSpacing: {
        widest2: '0.3em'
      },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(0.22, 1, 0.36, 1)'
      }
    }
  },
  plugins: []
}
