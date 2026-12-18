// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

// Root path for Vercel (and other root hosts). No subdirectory base.
// Set site to your production domain when known, e.g. 'https://kisland.vercel.app'
// https://astro.build/config
export default defineConfig({
  integrations: [react()],
  vite: {
    plugins: [tailwindcss()],
  },
});
