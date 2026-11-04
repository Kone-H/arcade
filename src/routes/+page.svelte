<script>
	import { resolve } from '$app/paths';
	import Card from '#lib/components/layout/Card.svelte';
</script>

<svelte:head>
	<title>Kehan's Home Page</title>
</svelte:head>

<Card>
	<div class="welcome">
		<h1>Welcome</h1>
		<p>This is a crossword puzzle game</p>
		<p>Are you ready to play?</p>
		<a class="start" href={resolve('/crossword')}>Go!</a>
		<p>Or try the new game:</p>
		<a class="start" href={resolve('/2048')}>Play 2048</a>
	</div>
</Card>

<style>
	.welcome {
		text-align: center;
	}

	.start {
		display: inline-block;
		margin: var(--space-2) 0 var(--space-5);
		padding: var(--space-3) var(--space-6);
		background-color: var(--color-accent);
		color: var(--color-text);
		font-size: var(--text-lg);
		font-weight: bold;
		text-decoration: none;
		border: 2px solid var(--color-border);
		border-radius: var(--radius);
		transition: transform 0.2s;
	}

	/* grow when the mouse is on it */
	.start:hover {
		transform: scale(1.05);
	}
</style>