/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  theme: {
    extend: {
      // One family everywhere. Supabase uses Circular (licensed); Figtree is the closest free match.
      fontFamily: {
        sans: ['Figtree', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      colors: {
        // Logo surfaces (navbar, footer, loading screen). Always black: the logo is never recoloured.
        ink: {
          DEFAULT: '#050505',
          900: '#0A0C0A',
          800: '#121513',
          700: '#1A1C1A',
        },
        // Logo green. Only on dark surfaces: it is unreadable as text on white.
        neon: {
          DEFAULT: '#00FF66',
          400: '#33FF85',
          500: '#00FF66',
          600: '#00CC52',
        },
        // Reading surfaces. Values live in src/index.css as CSS variables, one set for light and one for dark,
        // so every class below follows the theme toggle. brand passes WCAG AA as text on page and soft in both themes.
        brand: {
          DEFAULT: 'rgb(var(--brand) / <alpha-value>)',
          dark: 'rgb(var(--brand-dark) / <alpha-value>)',
          light: 'rgb(var(--brand-light) / <alpha-value>)',
          soft: 'rgb(var(--brand-soft) / <alpha-value>)',
        },
        // Text and icons sitting on a solid brand fill
        'on-brand': 'rgb(var(--on-brand) / <alpha-value>)',
        fg: {
          DEFAULT: 'rgb(var(--fg) / <alpha-value>)',
          soft: 'rgb(var(--fg-soft) / <alpha-value>)',
          muted: 'rgb(var(--fg-muted) / <alpha-value>)',
          subtle: 'rgb(var(--fg-subtle) / <alpha-value>)',
        },
        line: {
          DEFAULT: 'rgb(var(--line) / <alpha-value>)',
          strong: 'rgb(var(--line-strong) / <alpha-value>)',
          hover: 'rgb(var(--line-hover) / <alpha-value>)',
        },
        page: 'rgb(var(--page) / <alpha-value>)',
        soft: 'rgb(var(--soft) / <alpha-value>)',
        // Cards, menus and other raised panels (white in the light theme)
        surface: 'rgb(var(--surface) / <alpha-value>)',

        // Shadcn passthrough
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        card: { DEFAULT: 'hsl(var(--card))', foreground: 'hsl(var(--card-foreground))' },
        popover: { DEFAULT: 'hsl(var(--popover))', foreground: 'hsl(var(--popover-foreground))' },
        primary: { DEFAULT: 'hsl(var(--primary))', foreground: 'hsl(var(--primary-foreground))' },
        secondary: { DEFAULT: 'hsl(var(--secondary))', foreground: 'hsl(var(--secondary-foreground))' },
        muted: { DEFAULT: 'hsl(var(--muted))', foreground: 'hsl(var(--muted-foreground))' },
        accent: { DEFAULT: 'hsl(var(--accent))', foreground: 'hsl(var(--accent-foreground))' },
        destructive: { DEFAULT: 'hsl(var(--destructive))', foreground: 'hsl(var(--destructive-foreground))' },
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)'
      },
      keyframes: {
        'accordion-down': { from: { height: '0' }, to: { height: 'var(--radix-accordion-content-height)' } },
        'accordion-up': { from: { height: 'var(--radix-accordion-content-height)' }, to: { height: '0' } },
        'charge-ring': {
          '0%': { transform: 'scale(0.7)', opacity: '0' },
          '25%': { opacity: '1' },
          '100%': { transform: 'scale(1.3)', opacity: '0' },
        },
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(0,255,102,0.25), 0 0 40px rgba(0,255,102,0.12)' },
          '50%': { boxShadow: '0 0 35px rgba(0,255,102,0.55), 0 0 70px rgba(0,255,102,0.25)' },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
        'pulse-glow': 'pulse-glow 2.4s ease-in-out infinite',
        'charge-ring': 'charge-ring 3.6s ease-out infinite',
      },
      backgroundImage: {
        'radial-fade': 'radial-gradient(ellipse at center, rgba(0,255,102,0.18) 0%, transparent 60%)',
      },
    }
  },
  plugins: [require("tailwindcss-animate")],
};
