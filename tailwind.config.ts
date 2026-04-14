import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        surface: 'hsl(225 30% 6%)',
        'surface-2': 'hsl(225 25% 8%)',
        'surface-3': 'hsl(225 20% 11%)',
        'surface-4': 'hsl(225 20% 14%)',
        'accent-cyan': '#00e5ff',
        'accent-violet': '#7c3aed',
        'sev-p0': '#ef4444',
        'sev-p1': '#ea580c',
        'sev-p2': '#f59e0b',
        'sev-p3': '#3b82f6',
        'sev-p4': '#6b7280',
      },
    },
  },
  plugins: [],
};

export default config;
