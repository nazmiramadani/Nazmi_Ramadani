/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#2C67ED',
          hover: '#1F56D6',
          soft: 'rgba(44, 103, 237, 0.28)',
        },
        surface: {
          hero: '#050510',
          heroDeep: '#0B1226',
          dark: '#030711',
          darkCard: 'rgba(11, 18, 38, 0.52)',
          light: '#FFFFFF',
        },
        ink: {
          light: '#F0F0FF',
          mutedLight: '#9CA3AF',
          dark: '#09090B',
          mutedDark: '#52525B',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Outfit"', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'brand': '0 10px 28px -6px rgba(44, 103, 237, 0.28), 0 4px 12px -4px rgba(44, 103, 237, 0.22)',
        'brand-lg': '0 16px 38px -8px rgba(44, 103, 237, 0.38), 0 6px 16px -4px rgba(44, 103, 237, 0.25)',
        'pill-light': '0 12px 32px -8px rgba(9, 9, 11, 0.12), 0 2px 8px -2px rgba(9, 9, 11, 0.06)',
        'pill-dark': '0 12px 32px -8px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.08)',
        'card-light': '0 10px 30px -10px rgba(9, 9, 11, 0.08), 0 1px 3px rgba(9, 9, 11, 0.05)',
      },
    },
  },
  plugins: [],
}
