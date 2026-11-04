<script lang="ts">
	import { resolve } from '$app/paths';
	import Meta from '#lib/components/Meta.svelte';
	import { formatDate, pieces } from '#lib/writing.js';
</script>

<Meta title="Writing | Emily Daza" description="Writing by Emily Daza." />

<h1 class="page-title">Writing</h1>

{#if pieces.length > 0}
	<ul class="pieces">
		{#each pieces as piece (piece.slug)}
			<li>
				<a class="title" href={resolve('/writing/[slug]', { slug: piece.slug })}>{piece.title}</a>
				<time datetime={piece.date}>{formatDate(piece.date)}</time>
				{#if piece.description}
					<p class="description">{piece.description}</p>
				{/if}
			</li>
		{/each}
	</ul>
{:else}
	<p class="empty">Nothing here yet. Add a markdown file to <code>src/writing/</code> to publish a piece.</p>
{/if}

<style>
	.pieces {
		margin: clamp(2rem, 5vw, 3.5rem) 0 0;
		padding: 0;
		list-style: none;
		max-width: 52rem;
		display: grid;
		gap: 2rem;
	}

	li {
		display: grid;
		grid-template-columns: 1fr auto;
		align-items: baseline;
		column-gap: 2rem;
	}

	.title {
		font-family: var(--font-display);
		font-size: var(--step-3);
		line-height: 1.1;
		text-decoration-line: none;
	}

	.title:hover {
		text-decoration-line: underline;
	}

	time {
		color: var(--ink-muted);
		font-variant-numeric: tabular-nums;
		white-space: nowrap;
	}

	.description {
		grid-column: 1 / -1;
		max-width: var(--measure);
		margin: 0.35rem 0 0;
		color: var(--ink-muted);
	}

	.empty {
		margin-top: 2rem;
	}

	@media (max-width: 36rem) {
		li {
			grid-template-columns: 1fr;
		}

		time {
			margin-top: 0.25rem;
		}
	}
</style>
