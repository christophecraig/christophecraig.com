/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        surface: 'var(--surface)',
        'surface-raised': 'var(--surface-raised)',
        'surface-tint': 'var(--surface-tint)',
        'surface-soft': 'var(--surface-soft)',
        'surface-inverse': 'var(--surface-inverse)',
        ink: 'var(--ink)',
        'ink-muted': 'var(--ink-muted)',
        'ink-inverse': 'var(--ink-inverse)',
        accent: 'var(--accent)',
        'accent-strong': 'var(--accent-strong)',
        'accent-inverse': 'var(--accent-inverse)',
        line: 'var(--line)',
        'line-strong': 'var(--line-strong)',
      },
      fontFamily: {
        sans: 'var(--font-sans)',
        mono: 'var(--font-mono)',
      },
      borderRadius: {
        sm: 'var(--radius-sm)',
        md: 'var(--radius-md)',
        full: 'var(--radius-pill)',
      },
    },
  },
  plugins: [],
};
