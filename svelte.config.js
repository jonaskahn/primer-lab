/** Svelte compiler configuration, shared by Vite, svelte-check and ESLint. */
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

export default {
  preprocess: vitePreprocess(),
};
