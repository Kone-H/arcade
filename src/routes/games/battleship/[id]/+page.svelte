<script>
	import { tick } from 'svelte';
	import { resolve } from '$app/paths';
	import { isGameComplete, sunkShips } from '@kone_h/arcade-core';
	import Board from '#lib/components/battleship/Board.svelte';
	import GameStatus from '#lib/components/battleship/GameStatus.svelte';
	import { shipName, squareName } from '#lib/battleship/labels.js';

	/** @type {import('./$types').PageProps} */
	let { data, form } = $props();

	const game = $derived(data.game);
	const isPlayer = $derived(game.yourIndex !== -1);
	const canFire = $derived(game.status === 'active' && game.yourTurn);

	let firing = $state(false);
	/** @type {HTMLElement | undefined} */
	let resultMessage = $state();

	/** @type {import('$app/forms').SubmitFunction} */
	function enhanceShot() {
		firing = true;
		return async ({ update }) => {
			await update();
			firing = false;
			// the button just pressed is now disabled, so move focus to the result instead
			await tick();
			resultMessage?.focus();
		};
	}

	/** What happened with the shot the viewer just fired, from the action's return value. */
	const shotText = $derived.by(() => {
		if (!form?.shot) return '';
		const { x, y, result, sunk } = form.shot;
		const where = squareName(x, y);
		if (sunk) return `${where}: hit! You sank their ${shipName(sunk).toLowerCase()}.`;
		return result === 'hit' ? `${where}: hit!` : `${where}: miss.`;
	});

	// Board data for the two cases: a game in progress (opponent's ships hidden by the API)
	// and a finished game (both full boards, public).
	const ownBoard = $derived(game.status === 'done' ? game.boards[Math.max(game.yourIndex, 0)] : game.yourBoard);
	const otherBoard = $derived(game.status === 'done' ? game.boards[isPlayer ? 1 - game.yourIndex : 1] : null);
	const opponentName = $derived(isPlayer ? game.players[1 - game.yourIndex] ?? 'Opponent' : game.players[1]);
</script>

<svelte:head>
	<title>Battleship: {game.players[0]} vs {game.players[1] ?? '…'} - Kehan</title>
</svelte:head>

<h1>{game.players[0]} vs {game.players[1] ?? '(waiting for a player)'}</h1>

<GameStatus {game} />

<div class="messages">
	<p class="result" tabindex="-1" bind:this={resultMessage} role="status">
		{#if firing}Firing…{:else}{shotText}{/if}
	</p>
	{#if form?.error}
		<p class="error" role="alert">{form.error}</p>
	{/if}
</div>

<div class="boards">
	{#if game.status !== 'done'}
		<Board
			title="Your board"
			variant="own"
			ships={ownBoard.ships}
			shots={ownBoard.shots}
			sunk={sunkShips(ownBoard)}
			note={isGameComplete(ownBoard) ? 'Your whole fleet has been sunk.' : undefined}
		/>
		{#if game.status === 'active'}
			<Board
				title="{opponentName}'s board"
				variant="opponent"
				ships={[]}
				shots={game.opponentBoard.shots}
				sunk={game.opponentBoard.sunkShips}
				{canFire}
				{firing}
				{enhanceShot}
			/>
		{/if}
	{:else}
		<Board
			title={isPlayer ? 'Your board' : `${game.players[0]}'s board`}
			variant="own"
			yours={isPlayer}
			ships={ownBoard.ships}
			shots={ownBoard.shots}
			sunk={sunkShips(ownBoard)}
			note={isGameComplete(ownBoard) ? (isPlayer ? 'Your whole fleet was sunk.' : 'Every ship was sunk.') : undefined}
		/>
		<Board
			title="{opponentName}'s board"
			variant="opponent"
			ships={otherBoard.ships}
			shots={otherBoard.shots}
			sunk={sunkShips(otherBoard)}
			note={isGameComplete(otherBoard) ? 'Every ship was sunk.' : undefined}
		/>
	{/if}
</div>

{#if game.status === 'active'}
	<p class="help">Reload the page to see your opponent's latest move.</p>
{/if}

<section class="key" aria-labelledby="key-heading">
	<h2 id="key-heading">Key</h2>
	<ul>
		<li>Dot: miss</li>
		<li>Cross: hit</li>
		<li>Cross in a ring, dark square: part of a sunk ship</li>
		<li>Solid block: your ship, not hit yet</li>
	</ul>
</section>

<p><a href={resolve('/games/battleship')}>Back to the Battleship lobby</a></p>

<style>
	h1 {
		overflow-wrap: anywhere;
	}

	.messages {
		min-height: 2.5em;
	}

	.result {
		font-weight: bold;
		text-align: center;
	}

	.result:focus {
		outline: none;
	}

	.error {
		padding: var(--space-2) var(--space-3);
		border: 2px solid var(--color-error);
		border-radius: var(--radius);
		color: var(--color-error);
		font-weight: bold;
	}

	.boards {
		display: grid;
		/* side by side when there is room, stacked on narrow screens */
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 18rem), 1fr));
		gap: var(--space-5);
	}

	.help {
		text-align: center;
	}

	.key h2 {
		font-size: var(--text-base);
	}

	.key ul {
		margin: 0;
		font-size: var(--text-sm);
	}
</style>
