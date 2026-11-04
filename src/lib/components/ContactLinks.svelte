<script lang="ts">
	import LinkedinLogoIcon from 'phosphor-svelte/lib/LinkedinLogoIcon';
	import EnvelopeSimpleIcon from 'phosphor-svelte/lib/EnvelopeSimpleIcon';
	import PhoneIcon from 'phosphor-svelte/lib/PhoneIcon';
	import { contact } from '#lib/data/resume.js';
</script>

<ul class="contact">
	<li>
		<a href={contact.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
			<LinkedinLogoIcon size="2rem" />
		</a>
	</li>
	<li>
		<a href="mailto:{contact.email}" aria-label="Email">
			<EnvelopeSimpleIcon size="2rem" />
		</a>
	</li>
	<li>
		<a href="tel:{contact.phone}" aria-label="Phone">
			<PhoneIcon size="2rem" />
		</a>
	</li>
</ul>

<style>
	.contact {
		display: flex;
		gap: 0.5rem;
		margin: 0;
		padding: 0;
		list-style: none;
	}

	/* 48px tap targets around the icons; the icons use the theme’s text color. */
	a {
		display: grid;
		place-items: center;
		width: 3rem;
		height: 3rem;
		margin-left: -0.5rem;
		border-radius: 50%;
		color: inherit;
		transition: background-color 150ms ease;
	}

	li + li a {
		margin-left: 0;
	}

	a:hover {
		background: color-mix(in oklch, var(--ink) 10%, transparent);
	}

	@media (prefers-reduced-motion: reduce) {
		a {
			transition: none;
		}
	}
</style>
