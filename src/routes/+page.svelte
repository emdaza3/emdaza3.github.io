<script lang="ts">
	import { resolve } from '$app/paths';
	import ContactLinks from '#lib/components/ContactLinks.svelte';
	import Meta from '#lib/components/Meta.svelte';
	import Portrait from '#lib/components/Portrait.svelte';
	import { bio } from '#lib/data/resume.js';
	import { formatDate, pieces } from '#lib/writing.js';

	const latest = pieces[0];
</script>

<Meta title="Emily Daza" description={bio} />

<section class="hero">
	<div class="hello">
		<h1>Hi, I’m Emily.</h1>
		<p class="intro">{bio}</p>
	</div>
	<div class="portrait">
		<Portrait />
	</div>
</section>

{#if latest}
	<section class="latest">
		<h2>Latest writing</h2>
		<p>
			<a href={resolve('/writing/[slug]', { slug: latest.slug })}>{latest.title}</a>
			<time datetime={latest.date}>{formatDate(latest.date)}</time>
		</p>
	</section>
{/if}

<div class="reach">
	<ContactLinks />
</div>

<style>
	.hero {
		display: grid;
		grid-template-columns: 1fr auto;
		align-items: center;
		gap: clamp(2rem, 5vw, 5rem);
	}

	h1 {
		font-size: var(--step-display);
		line-height: 1;
	}

	.intro {
		max-width: var(--measure);
		margin: 1.5rem 0 0;
		font-size: var(--step-1);
		line-height: 1.45;
	}

	.portrait {
		--portrait-width: clamp(11rem, 20vw, 15rem);
	}

	.latest {
		margin-top: clamp(3.5rem, 8vw, 6rem);
	}

	h2 {
		font-size: var(--step-3);
	}

	.latest p {
		margin: 1rem 0 0;
	}

	.latest a {
		font-size: var(--step-1);
	}

	time {
		display: block;
		margin-top: 0.2rem;
		color: var(--ink-muted);
	}

	.reach {
		margin-top: clamp(2.5rem, 6vw, 4rem);
	}

	/* Phones: portrait first and smaller, then the greeting and bio. */
	@media (max-width: 40rem) {
		.hero {
			grid-template-columns: 1fr;
			gap: 1.5rem;
		}

		.portrait {
			--portrait-width: 9.5rem;
			order: -1;
		}

		.intro {
			font-size: 1.125rem;
			line-height: 1.5;
		}

		h2 {
			font-size: 2.5rem;
		}
	}
</style>
