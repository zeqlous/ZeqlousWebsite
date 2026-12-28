import { sveltekit } from '@sveltejs/kit/vite';
import adapter from '@sveltejs/adapter-static';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [
		sveltekit({
			adapter: adapter({ fallback: '404.html' }),
			// Pages are chosen by URL hash, so #links don't match element ids.
			prerender: { handleMissingId: 'ignore' },
			// GitHub Pages serves project sites under /<repo-name>; the deploy workflow sets BASE_PATH.
			paths: { base: process.env.BASE_PATH ?? '' }
		}),
		tailwindcss()
	]
});
