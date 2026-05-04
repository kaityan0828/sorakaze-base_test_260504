import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: '#0d1b2e',
        'navy-mid': '#182c45',
        'navy-light': '#1e3a5f',
        sky: '#4da8da',
        'sky-light': '#7ec8eb',
        'sky-pale': '#e8f4fc',
        accent: '#60c0a0',
        'off-white': '#f7f9fb',
        'gray-100': '#e8ecf0',
        'gray-300': '#b0bec5',
        'gray-500': '#607d8b',
        'gray-700': '#37474f',
      },
      fontFamily: {
        serif: ["var(--font-serif)"],
        sans: ["var(--font-sans)"],
      },
      transitionTimingFunction: {
        'smooth': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
      boxShadow: {
        'sm': '0 2px 8px rgba(13, 27, 46, 0.12)',
        'md': '0 8px 24px rgba(13, 27, 46, 0.16)',
        'lg': '0 20px 60px rgba(13, 27, 46, 0.22)',
      },
      borderRadius: {
        'lg': '16px',
      },
    },
  },
  plugins: [],
};

export default config;
