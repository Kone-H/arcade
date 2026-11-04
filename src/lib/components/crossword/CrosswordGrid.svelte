<script>
	import Cell from './Cell.svelte';

	/** @type {{ cells: import('#lib/crossword/crossword-data.js').CrosswordCell[] }} */
	let { cells } = $props();
</script>

<div class="puzzle">
	{#each cells as cell (cell.id)}
		<Cell {cell} />
	{/each}
</div>

<style>
	/* the 5x5 grid, centered on the page */
	.puzzle {
		display: grid;
		grid-template-columns: repeat(5, 1fr);
		width: min(100%, 500px);
		aspect-ratio: 1;
		margin: 0 auto;
	}
</style>