<script>
	import { hasMoves, hasWon } from '@kone_h/arcade-core';
	import {
		game,
		newGame,
		play,
		continueAfterWin,
		saveGame,
		loadGame
	} from '#lib/game/game.svelte.js';
		
	import { boardFromTiles } from '#lib/game/tiles.js';
	import Board from '#lib/components/game2048/Board.svelte';
	import ScorePanel from '#lib/components/game2048/ScorePanel.svelte';
	import StatusAnnouncer from '#lib/components/game2048/StatusAnnouncer.svelte';
	import GameOverlay from '#lib/components/game2048/GameOverlay.svelte';
	import ArrowPad from '#lib/components/game2048/ArrowPad.svelte';

	// restore the last game from localStorage, or start a new one
	if (game.tiles.length === 0 && !loadGame()) newGame();

	// writing to storage is a side effect, so $effect is the right tool here;
	// it re-runs whenever any part of `game` changes
	$effect(() => {
		saveGame();
	});

	let board = $derived(boardFromTiles(game.tiles));
	let won = $derived(hasWon(board));
	let over = $derived(!hasMoves(board));
	let showWin = $derived(won && !game.keepPlaying);
	let message = $derived(
		over
			? `Game over. Final score ${game.score}.`
			: showWin
				? 'You reached 2048.'
				: `Score ${game.score}`
	);

	/** @type {Record<string, import('#lib/game/tiles.js').Direction>} */
	const KEYS = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right' };

	/** @param {import('#lib/game/tiles.js').Direction} direction */
	function tryMove(direction) {
		if (over || showWin) return;
		play(direction);
	}

	/** @param {KeyboardEvent} event */
	function handleKey(event) {
		const direction = KEYS[event.key];
		if (!direction) return;
		if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
		if (event.target instanceof HTMLElement && event.target.closest('input, textarea, select')) {
			return;
		}
		// stop the arrow keys from scrolling the page
		event.preventDefault();
		tryMove(direction);
	}
</script>

<svelte:window onkeydown={handleKey} />

<svelte:head>
	<title>2048 - Kehan</title>
</svelte:head>

<h1>2048</h1>
<p class="hint">Use the arrow keys to slide the tiles. Equal tiles merge into one.</p>

<ScorePanel score={game.score} best={game.best} onNewGame={newGame} />

<div class="game">
	<Board tiles={game.tiles} />
	{#if over}
		<GameOverlay kind="lose" score={game.score} onNewGame={newGame} />
	{:else if showWin}
		<GameOverlay kind="win" score={game.score} onNewGame={newGame} onContinue={continueAfterWin} />
	{/if}
</div>

<ArrowPad onMove={tryMove} />

<StatusAnnouncer {message} />

<style>
	.hint {
		text-align: center;
	}

	.game {
		position: relative;
		width: min(100%, 32rem);
		margin: 0 auto;
	}
</style>