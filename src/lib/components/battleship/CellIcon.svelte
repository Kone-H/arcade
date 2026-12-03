<script>
	// One shape per state, so the states differ without relying on colour:
	// miss = dot, hit = cross, sunk = cross in a ring, your ship = solid block, water = nothing.

	/** @type {{ state: 'water' | 'ship' | 'miss' | 'hit' | 'sunk' }} */
	let { state } = $props();
</script>

{#if state === 'miss'}
	<svg viewBox="0 0 10 10" aria-hidden="true" focusable="false">
		<circle cx="5" cy="5" r="1.6" fill="currentColor" />
	</svg>
{:else if state === 'hit'}
	<svg viewBox="0 0 10 10" aria-hidden="true" focusable="false">
		<path d="M2.6 2.6 L7.4 7.4 M7.4 2.6 L2.6 7.4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
	</svg>
{:else if state === 'sunk'}
	<svg viewBox="0 0 10 10" aria-hidden="true" focusable="false">
		<circle cx="5" cy="5" r="3.9" fill="none" stroke="currentColor" stroke-width="0.9" />
		<path d="M3.3 3.3 L6.7 6.7 M6.7 3.3 L3.3 6.7" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" />
	</svg>
{:else if state === 'ship'}
	<svg viewBox="0 0 10 10" aria-hidden="true" focusable="false">
		<rect x="1.5" y="1.5" width="7" height="7" rx="1.5" fill="currentColor" />
	</svg>
{/if}

<style>
	svg {
		display: block;
		width: 100%;
		height: 100%;
	}
</style>
