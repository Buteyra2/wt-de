export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#FDFCFB',
          100: '#FAF8F5',
          200: '#F8F6F2', // main background
          300: '#F0ECE4',
          400: '#E6E0D6',
        },
        lavender: {
          50: '#FAF8FD',
          100: '#F4F0FA',
          200: '#EAE5F5', // primary pastel lavender
          300: '#DDD5ED',
          400: '#C7BCE0',
          500: '#A795CC',
          700: '#69578E',
          800: '#4D3E6B',
          900: '#34294A',
        },
        pink: {
          50: '#FDF8F9',
          100: '#FAF0F3',
          200: '#F4E4E8', // soft dusty pink
          300: '#EACFD6',
          400: '#DCB3BE',
          500: '#C78B9C',
          700: '#8A4F60',
          800: '#633342',
        },
        sage: {
          50: '#F8FAF8',
          100: '#EFF4EF',
          200: '#E5EDE5', // muted sage green
          300: '#D2E0D2',
          400: '#B8CBB8',
          500: '#8FA88F',
          700: '#556E55',
          800: '#3C4F3C',
        },
        softblue: {
          50: '#F8FAFC',
          100: '#F0F5FA',
          200: '#E5ECF5', // light pastel blue
          300: '#D2E0F0',
          400: '#B5CDE4',
          500: '#88AED3',
          700: '#4A6F94',
          800: '#344E6A',
        },
        ink: {
          900: '#2C2738', // primary dark text (warm deep plum charcoal)
          800: '#3E384D',
          700: '#534C63',
          600: '#6D657E',
          500: '#89819B',
          400: '#A9A2BA',
          300: '#CDC7DA',
          200: '#E3DFEC',
          100: '#F1EFF6',
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        serif: ['Lora', 'Georgia', 'serif'],
      },
      boxShadow: {
        'soft-sm': '0 2px 8px -2px rgba(60, 50, 75, 0.05)',
        'soft': '0 4px 16px -2px rgba(60, 50, 75, 0.06)',
        'soft-md': '0 8px 24px -4px rgba(60, 50, 75, 0.07)',
        'soft-lg': '0 12px 32px -4px rgba(60, 50, 75, 0.08)',
        'inner-soft': 'inset 0 2px 4px 0 rgba(60, 50, 75, 0.03)',
      },
      borderRadius: {
        '2xl': '1.25rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      }
    },
  },
  plugins: [],
}

