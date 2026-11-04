/**
 * Color themes, in the order the site cycles through them: from cream, a walk
 * around the color wheel (butter → peach → blush → lavender → sky → sage),
 * then back to cream. Reorder this list to change the pattern.
 *
 * Each page load starts at a random position in this order, and clicking
 * "Emily" in the header moves to the next theme.
 *
 * The colors live in `src/app.css` under `[data-theme='<id>']`, each one a
 * pastel paired with a deep tone. Light-mode devices see the pastel as the
 * background; dark-mode devices see it flipped. To add a theme, add its id here
 * and a matching block in app.css.
 */
import { updateFavicon } from './favicon.js';
import { updateThemeColor } from './theme-color.js';

export const themes = ['cream', 'butter', 'peach', 'blush', 'lavender', 'sky', 'sage'] as const;

export type Theme = (typeof themes)[number];

/**
 * Recolors the parts of the browser outside the page to the current theme:
 * the tab icon (desktop) and the address/status bar (phones).
 */
export function syncBrowserColors() {
	updateFavicon();
	updateThemeColor();
}

/** Moves to the next theme in the cycle, and recolors the browser to match. */
export function nextTheme() {
	const root = document.documentElement;
	const index = themes.indexOf(root.dataset.theme as Theme);
	root.dataset.theme = themes[(index + 1) % themes.length];
	syncBrowserColors();
}

/**
 * Inline <head> script that starts each page load at a random position in the
 * cycle, applied before first paint so there's no flash of the default colors.
 */
export const themeOnLoad = `<script>document.documentElement.dataset.theme = ${JSON.stringify(
	themes
)}[Math.floor(Math.random() * ${themes.length})];</script>`;
