import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';
import { BASE } from './src/lib/i18n/languages.ts';
import { ALL_PATHS } from './src/lib/site/pages.ts';

export default defineConfig({
	plugins: [
		sveltekit({
			compilerOptions: {
				// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},
			adapter: adapter({ pages: 'build', strict: true }),
			paths: { origin: BASE },
			prerender: {
				// All 160 pages are listed explicitly instead of relying on link crawling.
				crawl: false,
				entries: ALL_PATHS.map((p) => p as `/${string}`),
				handleHttpError: 'fail'
			}
		})
	],
	server: {
		// The translation catalogs live in ../i18n, outside the app folder.
		fs: { allow: ['..'] }
	}
});
