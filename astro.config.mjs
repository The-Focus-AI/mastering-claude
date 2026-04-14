// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://the-focus-ai.github.io',
  base: '/mastering-claude/',
  vite: {
    plugins: [tailwindcss()]
  }
});