<script>
	import CrosswordGrid from '#lib/components/crossword/CrosswordGrid.svelte';
	import ClueList from '#lib/components/crossword/ClueList.svelte';
	import { cells, across, down } from '#lib/crossword/crossword-data.js';
</script>

<svelte:head>
	<title>Puzzle</title>
</svelte:head>

<h1>Mini Puzzle</h1>

<CrosswordGrid {cells} />

<section>
	<ClueList title="Across" clues={across} />
</section>

<section>
	<ClueList title="Down" clues={down} />
</section>

<section>
	<h2>Answers</h2>
	<details>
		<summary>Reveal the answer</summary>
		<ClueList title="Across" clues={across} level={3} showAnswers />
		<ClueList title="Down" clues={down} level={3} showAnswers />
	</details>
</section>

<style>
	summary {
		padding: var(--space-3) 0;
		cursor: pointer;
	}
</style>