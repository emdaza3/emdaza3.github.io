import type { Component } from 'svelte';

/**
 * Each piece of writing is a markdown file in `src/writing/`. The file name
 * becomes its address: `src/writing/on-walking.md` → `/writing/on-walking/`.
 *
 * Frontmatter:
 *   title: required
 *   date: required, YYYY-MM-DD
 *   description: optional, shown under the title in the list
 */
type Frontmatter = { title?: string; date?: string | Date; description?: string };
type MarkdownModule = { default: Component; metadata?: Frontmatter };

export type Piece = {
	slug: string;
	title: string;
	date: string;
	description?: string;
	content: Component;
};

const modules = import.meta.glob<MarkdownModule>('/src/writing/*.md', { eager: true });

// mdsvex turns `date: 2026-11-05` into a full timestamp string; keep just the day.
function toIsoDate(date: string | Date, path: string): string {
	const day = (date instanceof Date ? date.toISOString() : String(date)).slice(0, 10);
	if (!/^\d{4}-\d{2}-\d{2}$/.test(day)) {
		throw new Error(`${path} has a "date" that isn't in YYYY-MM-DD form: ${date}`);
	}
	return day;
}

export const pieces: Piece[] = Object.entries(modules)
	.map(([path, mod]) => {
		const { title, date, description } = mod.metadata ?? {};
		if (!title || !date) {
			throw new Error(`${path} needs a "title" and a "date" in its frontmatter.`);
		}
		return {
			slug: path.slice(path.lastIndexOf('/') + 1, -'.md'.length),
			title,
			date: toIsoDate(date, path),
			description,
			content: mod.default
		};
	})
	.sort((a, b) => b.date.localeCompare(a.date));

export function getPiece(slug: string): Piece | undefined {
	return pieces.find((piece) => piece.slug === slug);
}

const dateFormat = new Intl.DateTimeFormat('en-US', {
	year: 'numeric',
	month: 'long',
	day: 'numeric',
	timeZone: 'UTC'
});

export function formatDate(isoDate: string): string {
	return dateFormat.format(new Date(`${isoDate}T00:00:00Z`));
}
