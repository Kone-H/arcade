// @ts-check

/**
 * @typedef {'up' | 'down' | 'left' | 'right'} Direction
 * @typedef {{ id: number, value: number, row: number, col: number, merged: boolean }} Tile
 */

const SIZE = 4;

/**
 * Maps position `index` of line `lineIndex` to a board cell.
 * Index 0 of every line is the edge the tiles move toward.
 * @param {number} lineIndex
 * @param {number} index
 * @param {Direction} direction
 * @returns {[number, number]} [row, col]
 */
function cellAt(lineIndex, index, direction) {
	switch (direction) {
		case 'left':
			return [lineIndex, index];
		case 'right':
			return [lineIndex, SIZE - 1 - index];
		case 'up':
			return [index, lineIndex];
		case 'down':
			return [SIZE - 1 - index, lineIndex];
		default:
			throw new Error(`Unknown direction: ${direction}`);
	}
}

/**
 * Turns the tile list into the plain number[][] board the package works with.
 * @param {Tile[]} tiles
 * @returns {number[][]}
 */
export function boardFromTiles(tiles) {
	const board = Array.from({ length: SIZE }, () => Array(SIZE).fill(0));
	for (const tile of tiles) {
		board[tile.row][tile.col] = tile.value;
	}
	return board;
}

/**
 * Gives every tile on the moved board the id of the tile it came from.
 * It only matches the package's output; the merge rules stay in the package.
 * @param {Tile[]} prevTiles tiles before the move
 * @param {number[][]} nextBoard the result of move(board, direction)
 * @param {Direction} direction
 * @returns {Tile[]}
 */
export function trackMove(prevTiles, nextBoard, direction) {
	const byCell = new Map(prevTiles.map((tile) => [`${tile.row},${tile.col}`, tile]));
	/** @type {Tile[]} */
	const result = [];

	for (let lineIndex = 0; lineIndex < SIZE; lineIndex++) {
		/** @type {Tile[]} */
		const oldTiles = [];
		/** @type {{ value: number, row: number, col: number }[]} */
		const newCells = [];

		for (let index = 0; index < SIZE; index++) {
			const [row, col] = cellAt(lineIndex, index, direction);
			const tile = byCell.get(`${row},${col}`);
			if (tile) oldTiles.push(tile);
			if (nextBoard[row][col] !== 0) newCells.push({ value: nextBoard[row][col], row, col });
		}

		let next = 0;
		for (const cell of newCells) {
			const tile = oldTiles[next];
			if (cell.value === tile.value) {
				// the tile slid here
				result.push({ ...tile, row: cell.row, col: cell.col, merged: false });
				next += 1;
			} else {
				// two tiles merged: the first keeps its id, the second is dropped
				result.push({ ...tile, value: cell.value, row: cell.row, col: cell.col, merged: true });
				next += 2;
			}
		}
	}
	return result;
}

/**
 * Adds the tile that spawn() placed as a new tile with a fresh id.
 * @param {Tile[]} tiles
 * @param {number[][]} before the board before spawn()
 * @param {number[][]} after the board returned by spawn()
 * @param {number} id
 * @returns {Tile[]}
 */
export function addSpawned(tiles, before, after, id) {
	for (let row = 0; row < SIZE; row++) {
		for (let col = 0; col < SIZE; col++) {
			if (before[row][col] === 0 && after[row][col] !== 0) {
				return [...tiles, { id, value: after[row][col], row, col, merged: false }];
			}
		}
	}
	return tiles;
}