<script>
	import { fade } from 'svelte/transition';
	import { motion } from '#lib/game/motion.js';

	/**
	 * @type {{
	 *   kind: 'win' | 'lose',
	 *   score: number,
	 *   onNewGame: () => void,
	 *   onContinue?: () => void
	 * }}
	 */
	let { kind, score, onNewGame, onContinue } = $props();

	/** @type {HTMLButtonElement | undefined} */
	let firstButton = $state();

	// moving focus is a side effect on the page, so $effect is the right tool here
	$effect(() => {
		firstButton?.focus();
	});
</script>

<div class="overlay" transition:fade={{ duration: motion(200) }}>
	<p class="title">{kind === 'win' ? 'You win!' : 'Game over'}</p>
	<p>Score: {score}</p>
	{#if kind === 'win'}
		<button bind:this={firstButton} type="button" onclick={onContinue}>Keep playing</button>
		<button type="button" onclick={onNewGame}>New Game</button>
	{:else}
		<button bind:this={firstButton} type="button" onclick={onNewGame}>Try again</button>
	{/if}
</div>

<style>
	.overlay {
		position: absolute;
		inset: 0;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: var(--space-2);
		background-color: rgb(255 255 255 / 0.9);
		border-radius: var(--radius);
		text-align: center;
	}

	.title {
		margin: 0;
		font-size: var(--text-2xl);
		font-weight: bold;
	}

	button {
		padding: var(--space-2) var(--space-5);
		background-color: var(--color-accent);
		color: var(--color-text);
		font-size: var(--text-base);
		font-weight: bold;
		border: 2px solid var(--color-border);
		border-radius: var(--radius);
		cursor: pointer;
	}
</style>