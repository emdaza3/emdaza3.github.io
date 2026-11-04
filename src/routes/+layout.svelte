<script lang="ts">
	import '@fontsource/luxurious-script/400.css';
	import '../app.css';

	import { onMount } from 'svelte';
	import { page } from '$app/state';
	import { asset, resolve } from '$app/paths';
	import favicon from '#lib/assets/favicon.svg';
	import { nextTheme, syncBrowserColors, themeOnLoad } from '#lib/themes.js';
	import MobileMenu from '#lib/components/MobileMenu.svelte';
	import { SITE_NAME, SITE_URL } from '#lib/site.js';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();

	const nav = [
		{ route: '/about', label: 'About' },
		{ route: '/writing', label: 'Writing' }
	] as const;

	function currentState(route: string): 'page' | 'true' | undefined {
		const id = page.route.id ?? '';
		if (id === route) return 'page';
		if (id.startsWith(`${route}/`)) return 'true';
		return undefined;
	}

	const links = $derived(
		nav.map((item) => ({
			href: resolve(item.route),
			label: item.label,
			current: currentState(item.route)
		}))
	);

	// Match the tab icon and the phone browser bar to the theme picked on load,
	// and again when the device switches between light and dark mode.
	onMount(() => {
		syncBrowserColors();
		const scheme = matchMedia('(prefers-color-scheme: dark)');
		scheme.addEventListener('change', syncBrowserColors);
		return () => scheme.removeEventListener('change', syncBrowserColors);
	});
</script>

<svelte:head>
	<!-- PNGs for phones and Safari; the SVG (recolored to the theme by
	     updateFavicon) wins in Chrome, Firefox, and Edge. -->
	<link rel="icon" href={asset('favicon-32.png')} sizes="32x32" type="image/png" />
	<link rel="icon" href={favicon} type="image/svg+xml" />
	<link rel="apple-touch-icon" href={asset('apple-touch-icon.png')} />
	<!-- Phone browser bar color before JavaScript runs (cream / dark brown);
	     updateThemeColor then sets both to the current theme. -->
	<meta name="theme-color" content="#f8edd8" media="(prefers-color-scheme: light)" />
	<meta name="theme-color" content="#32261c" media="(prefers-color-scheme: dark)" />
	<!-- Link previews (iMessage, LinkedIn, Slack, …). Per-page title, description,
	     and URL come from the Meta component on each page. -->
	<meta property="og:site_name" content={SITE_NAME} />
	<meta property="og:image" content="{SITE_URL}/og.jpg" />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta property="og:image:alt" content="Emily Daza’s portrait in a cameo frame beside her name" />
	<meta name="twitter:card" content="summary_large_image" />
	{@html themeOnLoad}
</svelte:head>

<div class="site">
	<header class="masthead">
		<a class="name" href={resolve('/')} aria-current={currentState('/')} onclick={nextTheme}>Emily</a>
		<nav class="nav-wide" aria-label="Main">
			<ul>
				{#each links as link (link.href)}
					<li>
						<a href={link.href} aria-current={link.current}>{link.label}</a>
					</li>
				{/each}
			</ul>
		</nav>
	</header>

	<main>
		{@render children()}
	</main>
</div>

<div class="nav-narrow">
	<MobileMenu {links} />
</div>

<style>
	.site {
		min-height: 100svh;
		max-width: 76rem;
		margin-inline: auto;
		padding: var(--gutter);
		display: grid;
		/* minmax(0, …) keeps wide content from stretching the page past the screen. */
		grid-template-columns: minmax(0, 1fr);
		grid-template-rows: auto 1fr;
		gap: clamp(3rem, 9vw, 7rem);
	}

	.masthead {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		align-items: baseline;
		gap: 1rem 2rem;
	}

	.name {
		font-family: var(--font-display);
		font-size: var(--step-3);
		line-height: 1;
		text-decoration: none;
	}

	nav ul {
		display: flex;
		gap: 1.75rem;
		margin: 0;
		padding: 0;
		list-style: none;
	}

	nav a {
		text-decoration-line: none;
	}

	nav a:hover,
	nav a[aria-current] {
		text-decoration-line: underline;
	}

	/* Below 40rem the header links give way to the menu button at the bottom left. */
	.nav-narrow {
		display: none;
	}

	@media (max-width: 40rem) {
		.nav-wide {
			display: none;
		}

		.nav-narrow {
			display: contents;
		}

		/* Leave room so the menu button never covers the end of the page. */
		.site {
			padding-bottom: calc(var(--gutter) * 2 + 3rem);
		}
	}
</style>
