<script>
	import { scale } from 'svelte/transition';
	import Tile from './Tile.svelte';
	import { motion } from '#lib/game/motion.js';

	/** @type {{ tiles: import('#lib/game/tiles.js').Tile[] }} */
	let { tiles } = $props();

	const cells = Array.from({ length: 16 }, (_, index) => index);
</script>

<section class="board" aria-label="Game board">
	{#each cells as index (index)}
		<div
			class="cell"
			style:grid-row={Math.floor(index / 4) + 1}
			style:grid-column={(index % 4) + 1}
		></div>
	{/each}

	{#each tiles as tile (tile.id)}
		<div
			class="slot"
			style:grid-row={tile.row + 1}
			style:grid-column={tile.col + 1}
			in:scale={{ duration: motion(150), start: 0.5 }}
		>
			<Tile value={tile.value} merged={tile.merged} />
		</div>
	{/each}
</section>

<style>
	.board {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		grid-template-rows: repeat(4, 1fr);
		gap: var(--space-2);
		width: 100%;
		aspect-ratio: 1;
		padding: var(--space-2);
		background-color: var(--board-bg);
		border-radius: var(--radius);
	}

	.cell {
		background-color: var(--board-cell);
		border-radius: var(--radius);
	}

	.slot {
		min-width: 0;
		min-height: 0;
	}
</style>