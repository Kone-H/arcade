<script>
	import { BOARD_SIZE, isValidShot } from '@kone_h/arcade-core';
	import Cell from './Cell.svelte';
	import { shipName, squareName } from '#lib/battleship/labels.js';

	/**
	 * One 10x10 board. The same component draws all three cases:
	 * - your own board: your ships plus the shots fired at you;
	 * - the opponent's board during a game: only your shots and the ships you sank
	 *   (the API never sends their other ships, so `ships` is empty);
	 * - either board after the game: everything, because a finished game is public.
	 * `yours` says whether the viewer owns this board (labels say "your carrier"); a visitor owns neither.
	 * @type {{
	 *   title: string,
	 *   variant: 'own' | 'opponent',
	 *   ships: { type: string, cells: { x: number, y: number }[] }[],
	 *   shots: { x: number, y: number, hit: boolean }[],
	 *   sunk: { type: string, length: number, cells: { x: number, y: number }[] }[],
	 *   yours?: boolean,
	 *   canFire?: boolean,
	 *   enhanceShot?: import('$app/forms').SubmitFunction,
	 *   firing?: boolean,
	 *   note?: string
	 * }}
	 */
	let {
		title,
		variant,
		ships,
		shots,
		sunk,
		yours = variant === 'own',
		canFire = false,
		enhanceShot,
		firing = false,
		note
	} = $props();

	const indexes = Array.from({ length: BOARD_SIZE }, (_, i) => i);
	const headingId = $derived(`board-${variant}`);

	/** cells are fireable on the opponent's board whenever the viewer plays in an active game */
	const fireable = $derived(variant === 'opponent' && enhanceShot !== undefined);

	/**
	 * @param {number} x
	 * @param {number} y
	 * @returns {{ state: 'water' | 'ship' | 'miss' | 'hit' | 'sunk', label: string }}
	 */
	function describe(x, y) {
		const name = squareName(x, y);
		const at = (/** @type {{ x: number, y: number }} */ c) => c.x === x && c.y === y;
		const shot = shots.find(at);
		const sunkShip = sunk.find((ship) => ship.cells.some(at));
		if (shot && sunkShip) return { state: 'sunk', label: `${name}, hit, ${sunkShip.type} sunk` };
		if (shot) return { state: shot.hit ? 'hit' : 'miss', label: `${name}, ${shot.hit ? 'hit' : 'miss'}` };

		const ship = ships.find((s) => s.cells.some(at));
		if (ship) {
			return { state: 'ship', label: `${name}, ${yours ? 'your ' : ''}${ship.type}, not hit` };
		}
		if (fireable && canFire) return { state: 'water', label: `Fire at ${name}` };
		return { state: 'water', label: `${name}, ${fireable ? 'not fired' : 'water'}` };
	}
</script>

<section class="board" aria-labelledby={headingId}>
	<h2 id={headingId}>{title}</h2>

	<div class="grid">
		<span aria-hidden="true"></span>
		{#each indexes as x (x)}
			<span class="axis" aria-hidden="true">{String.fromCharCode(65 + x)}</span>
		{/each}

		{#each indexes as y (y)}
			<span class="axis" aria-hidden="true">{y + 1}</span>
			{#each indexes as x (x)}
				{@const cell = describe(x, y)}
				<Cell
					{x}
					{y}
					state={cell.state}
					label={cell.label}
					{fireable}
					disabled={!canFire || firing || !isValidShot({ shots, sunkShips: sunk }, x, y)}
					{enhanceShot}
				/>
			{/each}
		{/each}
	</div>

	{#if note}
		<p class="note">{note}</p>
	{/if}
	<p class="sunk-list">
		Ships sunk:
		{#if sunk.length === 0}
			none yet
		{:else}
			{sunk.map((ship) => `${shipName(ship.type)} (${ship.length})`).join(', ')}
		{/if}
	</p>
</section>

<style>
	.board {
		min-width: 0;
	}

	h2 {
		margin: 0 0 var(--space-2);
		font-size: var(--text-lg);
		text-align: center;
	}

	.grid {
		display: grid;
		/* one narrow column for the row numbers, then ten equal squares */
		grid-template-columns: 1.4em repeat(10, 1fr);
		width: 100%;
		border: 2px solid var(--cell-line);
		background-color: var(--color-surface);
	}

	.axis {
		display: flex;
		align-items: center;
		justify-content: center;
		font-size: var(--text-sm);
		font-weight: bold;
	}

	.note {
		font-weight: bold;
		color: var(--banner-lose);
	}

	.sunk-list {
		margin: var(--space-2) 0 0;
		font-size: var(--text-sm);
	}
</style>
