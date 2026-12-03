<script>
	// Placeholder until Phase 7 builds the game list. It exists now so that login and
	// register have somewhere to redirect, and the NavBar can link to it.
	import { resolve } from '$app/paths';
	import Card from '#lib/components/layout/Card.svelte';

	/** @type {import('./$types').PageProps} */
	let { data } = $props();
</script>

<svelte:head>
	<title>Battleship - Kehan</title>
</svelte:head>

<h1>Battleship</h1>

<Card>
	{#if data.user}
		<p>Welcome, {data.user.username}. The game list is coming soon.</p>
	{:else}
		<p>
			<a href={resolve('/login')}>Log in</a> or <a href={resolve('/register')}>register</a> to play.
		</p>
	{/if}
</Card>
