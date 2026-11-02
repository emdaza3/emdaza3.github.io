<script lang="ts">
	type Link = { href: string; label: string; current?: 'page' | 'true' };

	let { links }: { links: Link[] } = $props();

	let panel: HTMLElement;
</script>

<!--
	Uses the browser's popover feature, which handles opening, closing on Escape
	or an outside tap, and aria-expanded on the button.
-->
<button class="menu-button" type="button" popovertarget="site-menu" aria-label="Menu">
	<span class="icon" aria-hidden="true"><span></span><span></span><span></span></span>
</button>

<nav id="site-menu" class="menu-panel" popover="auto" aria-label="Main" bind:this={panel}>
	<ul>
		{#each links as link (link.href)}
			<li>
				<a href={link.href} aria-current={link.current} onclick={() => panel.hidePopover()}>
					{link.label}
				</a>
			</li>
		{/each}
	</ul>
</nav>

<style>
	.menu-button {
		position: fixed;
		left: var(--gutter);
		bottom: var(--gutter);
		z-index: 1;
		display: grid;
		place-items: center;
		width: 3rem;
		height: 3rem;
		padding: 0;
		border: 0;
		border-radius: 50%;
		background: var(--ink);
		color: var(--bg);
		cursor: pointer;
	}

	/* Hamburger: three bars 6px apart. When the menu is open, the outer two
	   meet in the middle and rotate into a cross while the middle one fades. */
	.icon {
		position: relative;
		width: 20px;
		height: 14px;
	}

	.icon span {
		position: absolute;
		left: 0;
		width: 100%;
		height: 2px;
		border-radius: 1px;
		background: currentColor;
		transition:
			transform 220ms ease,
			opacity 150ms ease;
	}

	.icon span:nth-child(1) {
		top: 0;
	}

	.icon span:nth-child(2) {
		top: 6px;
	}

	.icon span:nth-child(3) {
		top: 12px;
	}

	.menu-button:has(+ .menu-panel:popover-open) .icon span:nth-child(1) {
		transform: translateY(6px) rotate(45deg);
	}

	.menu-button:has(+ .menu-panel:popover-open) .icon span:nth-child(2) {
		opacity: 0;
	}

	.menu-button:has(+ .menu-panel:popover-open) .icon span:nth-child(3) {
		transform: translateY(-6px) rotate(-45deg);
	}

	.menu-panel {
		position: fixed;
		inset: auto auto calc(var(--gutter) + 3.5rem) var(--gutter);
		min-width: 11rem;
		margin: 0;
		padding: 0.5rem;
		border: 0;
		border-radius: 1rem;
		background: var(--ink);
		color: var(--bg);
		opacity: 0;
		translate: 0 0.5rem;
		transition:
			opacity 160ms ease,
			translate 160ms ease,
			display 160ms allow-discrete,
			overlay 160ms allow-discrete;
	}

	.menu-panel:popover-open {
		opacity: 1;
		translate: 0 0;
	}

	@starting-style {
		.menu-panel:popover-open {
			opacity: 0;
			translate: 0 0.5rem;
		}
	}

	ul {
		margin: 0;
		padding: 0;
		list-style: none;
	}

	a {
		display: block;
		padding: 0.5rem 0.75rem;
		font-size: var(--step-1);
		line-height: 1.2;
		text-decoration-line: none;
	}

	a[aria-current] {
		text-decoration-line: underline;
	}

	/* The global focus ring uses --ink, which is this panel's background. */
	a:focus-visible {
		outline-color: var(--bg);
		outline-offset: -2px;
	}

	@media (prefers-reduced-motion: reduce) {
		.menu-panel,
		.icon span {
			transition: none;
		}
	}
</style>
