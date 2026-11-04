/**
 * Tints the phone browser's own interface (the address bar in Chrome on
 * Android, the status bar and toolbar in Safari) to the current theme's
 * background, via the theme-color meta tags. Browsers apply changes live.
 */

let canvas: HTMLCanvasElement | undefined;

/**
 * Converts any CSS color (the themes use oklch) to rgb(), which every browser
 * accepts in theme-color, by painting one pixel and reading it back.
 */
function toRgb(color: string): string {
	canvas ??= Object.assign(document.createElement('canvas'), { width: 1, height: 1 });
	const ctx = canvas.getContext('2d', { willReadFrequently: true });
	if (!ctx) return color;
	ctx.clearRect(0, 0, 1, 1);
	ctx.fillStyle = color;
	ctx.fillRect(0, 0, 1, 1);
	const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data;
	return `rgb(${r}, ${g}, ${b})`;
}

/** Sets every theme-color tag to the background color currently showing. */
export function updateThemeColor() {
	const bg = getComputedStyle(document.documentElement).getPropertyValue('--bg').trim();
	if (!bg) return;
	const rgb = toRgb(bg);
	for (const meta of document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]')) {
		meta.content = rgb;
	}
}
