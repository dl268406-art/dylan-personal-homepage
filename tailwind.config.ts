import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Sora', 'Inter', 'PingFang SC', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'PingFang SC', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        ink: {
          950: '#05060A',
          900: '#0A0C12',
          800: '#10131C',
          700: '#171B27',
        },
      },
      letterSpacing: {
        ultra: '0.4em',
      },
      animation: {
        'spin-slow': 'spin 28s linear infinite',
        float: 'float 7s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-14px)' },
        },
      },
    },
  },
  plugins: [],
} satisfies Config
