<script>
	/** @type {{ value: number, merged?: boolean }} */
	let { value, merged = false } = $props();

	let colour = $derived(value > 2048 ? 'super' : String(value));
	let digits = $derived(String(value).length);
</script>

<div
	class="tile"
	class:merged
	class:three-digits={digits === 3}
	class:four-digits={digits >= 4}
	style:background-color={`var(--tile-${colour})`}
	style:color={value >= 128 ? 'var(--tile-ink-light)' : 'var(--tile-ink-dark)'}
>
	{value}
</div>

<style>
	.tile {
		display: grid;
		place-items: center;
		width: 100%;
		height: 100%;
		border-radius: var(--radius);
		font-size: var(--text-2xl);
		font-weight: bold;
	}

	.three-digits {
		font-size: var(--text-xl);
	}

	.four-digits {
		font-size: var(--text-lg);
	}

	/* a short pop when two tiles merge */
	.merged {
		animation: pop 150ms ease-out;
	}

	@keyframes pop {
		50% {
			transform: scale(1.12);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.merged {
			animation: none;
		}
	}
</style>