<script>
	/** @type {{ onMove: (direction: import('#lib/game/tiles.js').Direction) => void }} */
	let { onMove } = $props();
</script>

<div class="pad">
	<button class="up" type="button" aria-label="Move up" onclick={() => onMove('up')}>↑</button>
	<button class="left" type="button" aria-label="Move left" onclick={() => onMove('left')}>←</button>
	<button class="down" type="button" aria-label="Move down" onclick={() => onMove('down')}>↓</button>
	<button class="right" type="button" aria-label="Move right" onclick={() => onMove('right')}>→</button>
</div>

<style>
	/* hidden on desktop: only touch screens without hover get the on-screen arrows */
	.pad {
		display: none;
	}

	@media (hover: none) and (pointer: coarse) {
		.pad {
			display: grid;
			grid-template-columns: repeat(3, 3.5rem);
			grid-template-rows: repeat(2, 3.5rem);
			gap: var(--space-2);
			justify-content: center;
			margin-top: var(--space-5);
		}
	}

	button {
		font-size: var(--text-xl);
		background-color: var(--color-nav-bg);
		color: var(--color-nav-text);
		border: none;
		border-radius: var(--radius);
	}

	.up {
		grid-column: 2;
		grid-row: 1;
	}

	.left {
		grid-column: 1;
		grid-row: 2;
	}

	.down {
		grid-column: 2;
		grid-row: 2;
	}

	.right {
		grid-column: 3;
		grid-row: 2;
	}
</style>