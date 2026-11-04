// @ts-check

import { move, spawn, canMove, scoreMove } from '@kone_h/arcade-core';
import { boardFromTiles, trackMove, addSpawned } from './tiles.js';

/**
 * @typedef {import('./tiles.js').Tile} Tile
 * @typedef {import('./tiles.js').Direction} Direction
 */

/** @type {{ tiles: Tile[], score: number, best: number, keepPlaying: boolean, nextId: number }} */
export const game = $state({ tiles: [], score: 0, best: 0, keepPlaying: false, nextId: 1 });

/**
 * Spawns one 2 or 4 and gives it the next id.
 * @param {Tile[]} tiles
 * @returns {Tile[]}
 */
function spawnTile(tiles) {
	const before = boardFromTiles(tiles);
	const after = spawn(before);
	const next = addSpawned(tiles, before, after, game.nextId);
	game.nextId += 1;
	return next;
}

/** Starts a new game with two tiles. The best score is kept. */
export function newGame() {
	game.tiles = spawnTile(spawnTile([]));
	game.score = 0;
	game.keepPlaying = false;
}

/**
 * Plays one move. A move that changes nothing is ignored: no spawn, no score.
 * @param {Direction} direction
 */
export function play(direction) {
	const board = boardFromTiles(game.tiles);
	if (!canMove(board, direction)) return;

	const gain = scoreMove(board, direction);
	const moved = move(board, direction);
	game.tiles = spawnTile(trackMove(game.tiles, moved, direction));
	game.score += gain;
	game.best = Math.max(game.best, game.score);
}

/** Hides the win message so the player can keep going past 2048. */
export function continueAfterWin() {
	game.keepPlaying = true;
}