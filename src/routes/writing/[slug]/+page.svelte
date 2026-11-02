<script lang="ts">
	import { formatDate } from '#lib/writing.js';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const Content = $derived(data.piece.content);
</script>

<svelte:head>
	<title>{data.piece.title} | Emily</title>
	{#if data.piece.description}
		<meta name="description" content={data.piece.description} />
	{/if}
</svelte:head>

<article>
	<h1 class="page-title">{data.piece.title}</h1>
	<time datetime={data.piece.date}>{formatDate(data.piece.date)}</time>

	<div class="prose">
		<Content />
	</div>
</article>

<style>
	article {
		max-width: 52rem;
	}

	time {
		display: block;
		margin-top: 1rem;
		color: var(--ink-muted);
	}

	.prose {
		margin-top: clamp(2rem, 5vw, 3.5rem);
	}
</style>
