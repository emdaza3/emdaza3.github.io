<script lang="ts">
	import { page } from '$app/state';
	import { SITE_URL } from '#lib/site.js';

	/**
	 * Per-page title, description, and link-preview tags (what iMessage, LinkedIn,
	 * Slack, etc. show when the page is shared). Site-wide preview tags, like the
	 * image, live in +layout.svelte.
	 */
	let {
		title,
		description,
		type = 'website'
	}: { title: string; description: string; type?: 'website' | 'article' } = $props();

	const url = $derived(`${SITE_URL}${page.url.pathname}`);
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={url} />
	<meta property="og:type" content={type} />
	<meta property="og:url" content={url} />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
</svelte:head>
