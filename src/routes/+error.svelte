<script lang="ts">
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
</script>

<svelte:head>
	<title>{page.status} | Emily Daza</title>
</svelte:head>

<h1 class="page-title">{page.status === 404 ? 'Page not found' : 'Something went wrong'}</h1>

<p class="prose">
	{page.error?.message}
	<a href={resolve('/')}>Go to the home page</a>.
</p>

<style>
	p {
		margin-top: 2rem;
	}
</style>
