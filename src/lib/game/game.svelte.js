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


const STORAGE_KEY = 'arcade-2048';

/**
 * Checks that data read back from localStorage has the shape of `game`.
 * @param {any} data
 * @returns {boolean}
 */
function isSavedGame(data) {
	return (
		data !== null &&
		typeof data === 'object' &&
		Array.isArray(data.tiles) &&
		data.tiles.every(
			(/** @type {any} */ tile) =>
				Number.isInteger(tile?.id) &&
				Number.isInteger(tile?.value) &&
				Number.isInteger(tile?.row) &&
				Number.isInteger(tile?.col)
		) &&
		Number.isInteger(data.score) &&
		Number.isInteger(data.best) &&
		typeof data.keepPlaying === 'boolean' &&
		Number.isInteger(data.nextId)
	);
}

/** Writes the whole game to localStorage so it survives closing the browser. */
export function saveGame() {
	try {
		localStorage.setItem(STORAGE_KEY, JSON.stringify(game));
	} catch (err) {
		// storage can be full or blocked (private mode); the game still works without it
		console.error(err);
	}
}

/**
 * Restores a saved game. Returns false when there is nothing valid to restore.
 * @returns {boolean}
 */
export function loadGame() {
	try {
		const raw = localStorage.getItem(STORAGE_KEY);
		if (raw === null) return false;

		const saved = JSON.parse(raw);
		if (!isSavedGame(saved) || saved.tiles.length === 0) return false;

		game.tiles = saved.tiles.map((/** @type {Tile} */ tile) => ({ ...tile, merged: false }));
		game.score = saved.score;
		game.best = saved.best;
		game.keepPlaying = saved.keepPlaying;
		game.nextId = saved.nextId;
		return true;
	} catch (err) {
		console.error(err);
		return false;
	}
}