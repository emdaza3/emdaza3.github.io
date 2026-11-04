<script lang="ts">
	import Meta from '#lib/components/Meta.svelte';
	import { formatDate } from '#lib/writing.js';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const Content = $derived(data.piece.content);
</script>

<Meta
	title="{data.piece.title} | Emily Daza"
	description={data.piece.description ?? `${data.piece.title}, by Emily Daza.`}
	type="article"
/>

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
