// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

// GitHub Pages serves this repo at /kisland/.
// For Vercel / Cloudflare Pages root deploys, set base: '/' (or omit).
const base = process.env.PUBLIC_BASE_PATH ?? '/kisland';

// https://astro.build/config
export default defineConfig({
  site: 'https://kinkihi.github.io',
  base,
  integrations: [react()],
  vite: {
    plugins: [tailwindcss()],
  },
});
