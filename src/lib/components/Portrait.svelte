<script lang="ts">
	import portrait from '#lib/assets/emily.jpg';
</script>

<!--
	A cameo frame: the photo in an oval, a thin solid line around it, and a ring
	of beads outside that. Both use the theme's text color, so the frame changes
	with the theme.
-->
<figure class="frame">
	<img src={portrait} alt="Portrait of Emily Daza" width="512" height="512" />
</figure>

<style>
	.frame {
		position: relative;
		width: var(--portrait-width, 15rem);
		aspect-ratio: 4 / 5;
		margin: 18px;
		padding: 8px;
		border: 1.5px solid var(--ink);
		border-radius: 50%;
	}

	/* The bead ring */
	.frame::after {
		content: '';
		position: absolute;
		inset: -11px;
		border: 3px dotted var(--ink);
		border-radius: 50%;
		pointer-events: none;
	}

	img {
		display: block;
		width: 100%;
		height: 100%;
		object-fit: cover;
		object-position: 50% 30%;
		border-radius: 50%;
	}
</style>
