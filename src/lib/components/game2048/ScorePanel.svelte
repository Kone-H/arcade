<script>
	/** @type {{ score: number, best: number, onNewGame: () => void }} */
	let { score, best, onNewGame } = $props();
</script>

<div class="panel">
	<div class="box">
		<span class="label">Score</span>
		<span class="value">{score}</span>
	</div>
	<div class="box">
		<span class="label">Best</span>
		<span class="value">{best}</span>
	</div>
	<button type="button" onclick={onNewGame}>New Game</button>
</div>

<style>
	.panel {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: center;
		gap: var(--space-3);
		margin-bottom: var(--space-4);
	}

	.box {
		display: flex;
		flex-direction: column;
		align-items: center;
		min-width: 5rem;
		padding: var(--space-2) var(--space-3);
		background-color: var(--color-nav-bg);
		color: var(--color-nav-text);
		border-radius: var(--radius);
	}

	.label {
		font-size: var(--text-sm);
	}

	.value {
		font-size: var(--text-lg);
		font-weight: bold;
	}

	button {
		padding: var(--space-3) var(--space-5);
		background-color: var(--color-accent);
		color: var(--color-text);
		font-size: var(--text-base);
		font-weight: bold;
		border: 2px solid var(--color-border);
		border-radius: var(--radius);
		cursor: pointer;
	}
</style>