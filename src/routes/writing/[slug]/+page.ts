import { error } from '@sveltejs/kit';
import { getPiece, pieces } from '#lib/writing.js';
import type { EntryGenerator, PageLoad } from './$types';

export const entries: EntryGenerator = () => pieces.map(({ slug }) => ({ slug }));

export const load: PageLoad = ({ params }) => {
	const piece = getPiece(params.slug);
	if (!piece) error(404, 'There’s no piece of writing at this address.');
	return { piece };
};
