<script>
	/**
	 * @type {{
	 *   title: string,
	 *   clues: import('#lib/crossword/crossword-data.js').Clue[],
	 *   level?: 2 | 3,
	 *   showAnswers?: boolean
	 * }}
	 */
	let { title, clues, level = 2, showAnswers = false } = $props();
</script>

{#if level === 3}
	<h3>{title}</h3>
{:else}
	<h2>{title}</h2>
{/if}
<ol>
	{#each clues as clue (clue.number)}
		<li value={clue.number}>{showAnswers ? clue.answer : clue.text}</li>
	{/each}
</ol>