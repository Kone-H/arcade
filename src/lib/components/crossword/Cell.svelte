<script>
	/** @type {{ cell: import('#lib/crossword/crossword-data.js').CrosswordCell }} */
	let { cell } = $props();

	// accepts the answer in upper or lower case, e.g. [Ii]
	let pattern = $derived(cell.answer ? `[${cell.answer}${cell.answer.toLowerCase()}]` : '');
</script>

<div class="cell" class:blocked={cell.answer === null}>
	{#if cell.answer}
		<input type="text" maxlength="1" {pattern} placeholder=" " aria-label={cell.label} />
	{/if}
</div>

<style>
	.cell {
		background-color: var(--color-cell);
		border: 1px solid var(--color-border);
	}

	.blocked {
		background-color: var(--color-blocked);
	}

	input {
		width: 100%;
		height: 100%;
		border: none;
		background-color: transparent;
		color: var(--color-text);
		font-size: var(--text-2xl);
		text-align: center;
		text-transform: uppercase;
	}

	input:focus-visible {
		outline-offset: -4px;
	}

	/* check answers: the space placeholder keeps empty cells neutral */
	input:not(:placeholder-shown):valid {
		background-color: var(--color-correct);
	}

	input:not(:placeholder-shown):invalid {
		background-color: var(--color-wrong);
	}
</style>