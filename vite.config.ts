import adapter from '@sveltejs/adapter-auto';
import { sveltekit } from '@sveltejs/kit/vite';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';

export default defineConfig({
  build: {
    // Browsers that support light-dark(). For older targets Vite rewrites those colors in a way
    // that dark mode tools, such as Brave's Night Mode, can't read.
    cssTarget: ['chrome123', 'edge123', 'firefox120', 'safari17.5']
  },
  plugins: [
    tailwindcss(),
    sveltekit({
      preprocess: vitePreprocess(),
      // adapter-auto detects Vercel when it builds there
      adapter: adapter()
    })
  ]
});
