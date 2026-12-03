<script>
	import { enhance } from '$app/forms';
	import CellIcon from './CellIcon.svelte';

	/**
	 * A square that can be fired at is its own form with one button: Tab + Enter fires,
	 * with no keyboard code, and the shot always goes through the SvelteKit server.
	 * Any other square is a labelled image.
	 * @type {{
	 *   x: number,
	 *   y: number,
	 *   state: 'water' | 'ship' | 'miss' | 'hit' | 'sunk',
	 *   label: string,
	 *   fireable?: boolean,
	 *   disabled?: boolean,
	 *   enhanceShot?: import('$app/forms').SubmitFunction
	 * }}
	 */
	let { x, y, state, label, fireable = false, disabled = false, enhanceShot } = $props();
</script>

{#if fireable}
	<form class="cell {state}" method="POST" action="?/shoot" use:enhance={enhanceShot}>
		<input type="hidden" name="x" value={x} />
		<input type="hidden" name="y" value={y} />
		<button type="submit" aria-label={label} {disabled}>
			<CellIcon {state} />
		</button>
	</form>
{:else}
	<span class="cell {state}" role="img" aria-label={label}>
		<CellIcon {state} />
	</span>
{/if}

<style>
	.cell {
		display: block;
		aspect-ratio: 1;
		margin: 0;
		background-color: var(--cell-water);
		border: 1px solid var(--cell-line);
		color: var(--cell-miss);
	}

	.ship {
		color: var(--cell-ship);
	}

	.hit {
		background-color: var(--cell-hit-bg);
		color: var(--cell-hit);
	}

	.sunk {
		background-color: var(--cell-sunk-bg);
		color: var(--cell-sunk);
	}

	button {
		display: block;
		width: 100%;
		height: 100%;
		padding: 0;
		background: transparent;
		border: none;
		color: inherit;
		cursor: crosshair;
	}

	button:disabled {
		cursor: default;
	}

	/* targeted: the square under the mouse or keyboard focus */
	button:not(:disabled):hover,
	button:focus-visible {
		background-color: var(--cell-target);
	}

	button:focus-visible {
		outline: 3px solid var(--color-focus);
		outline-offset: -3px;
	}
</style>
