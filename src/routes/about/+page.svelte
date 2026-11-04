<script lang="ts">
	import Meta from '#lib/components/Meta.svelte';
	import { intro, linkedin, sections } from '#lib/data/resume.js';
</script>

<Meta title="About | Emily Daza" description={intro} />

<article>
	<h1 class="page-title">About</h1>

	<p class="intro">{intro}</p>
	<p class="elsewhere">
		<a href={linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
	</p>

	{#each sections as section (section.title)}
		<section>
			<h2>{section.title}</h2>
			<ul class="entries">
				{#each section.entries as entry (entry.date + entry.title)}
					<li class="entry">
						<span class="date">{entry.date}</span>
						<div>
							<h3>{entry.title}</h3>
							{#if entry.org || entry.location}
								<!-- Kept on one line so no stray space lands before the comma. -->
								<p class="where">{#if entry.org && entry.link}<a href={entry.link} target="_blank" rel="noopener noreferrer">{entry.org}</a>{:else if entry.org}{entry.org}{/if}{#if entry.org && entry.location}{', '}{/if}{#if entry.location}<span class="location">{entry.location}</span>{/if}</p>
							{/if}
							{#if entry.description}
								<p class="description">{entry.description}</p>
							{/if}
						</div>
					</li>
				{/each}
			</ul>
		</section>
	{/each}
</article>

<style>
	article {
		max-width: 52rem;
	}

	.intro {
		max-width: var(--measure);
		margin: clamp(2rem, 5vw, 3.5rem) 0 0;
		font-size: var(--step-1);
		line-height: 1.45;
	}

	.elsewhere {
		margin: 1rem 0 0;
	}

	section {
		margin-top: clamp(3rem, 7vw, 5rem);
	}

	h2 {
		font-size: var(--step-4);
	}

	.entries {
		margin: 1.5rem 0 0;
		padding: 0;
		list-style: none;
		display: grid;
		gap: 1.75rem;
	}

	.entry {
		display: grid;
		grid-template-columns: 9rem 1fr;
		column-gap: 2rem;
		align-items: baseline;
	}

	.date {
		color: var(--ink-muted);
		font-variant-numeric: tabular-nums;
		white-space: nowrap;
	}

	/* Entry titles are text, not headings in the script face. */
	h3 {
		font-family: var(--font-body);
		font-size: var(--step-0);
		line-height: 1.4;
		text-wrap: pretty;
	}

	.where,
	.description {
		margin: 0.2rem 0 0;
		max-width: var(--measure);
	}

	.where {
		font-style: italic;
	}

	.location {
		color: var(--ink-muted);
	}

	.description {
		color: var(--ink-muted);
	}

	/* Phones: one column, and every size steps down so entries don't sprawl. */
	@media (max-width: 40rem) {
		h1 {
			font-size: 3rem;
		}

		.intro {
			font-size: 1.125rem;
			line-height: 1.5;
		}

		.elsewhere {
			font-size: 1rem;
		}

		h2 {
			font-size: 2.5rem;
		}

		.entries {
			margin-top: 1rem;
			gap: 1.25rem;
			font-size: 0.9375rem;
			line-height: 1.5;
		}

		.entry {
			grid-template-columns: 1fr;
		}

		h3 {
			font-size: 1rem;
		}

		.date {
			margin-bottom: 0.1rem;
		}
	}
</style>
