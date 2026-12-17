import { GAME_SLUGS } from '#lib/site/pages.ts';
import type { EntryGenerator } from './$types';

export const entries: EntryGenerator = () => GAME_SLUGS.map((game: string) => ({ game }));
