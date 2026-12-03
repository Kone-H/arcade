// Small display helpers shared by the Battleship pages. No game rules here:
// the rules live in @kone_h/arcade-core and are enforced by the API.

/**
 * Square name as players say it: x = column (A-J), y = row (1-10). x=1, y=3 is "B4".
 * @param {number} x
 * @param {number} y
 */
export function squareName(x, y) {
	return String.fromCharCode(65 + x) + (y + 1);
}

/**
 * A one-line status for a game in the lobby list.
 * @param {{ status: string, yourIndex: number, yourTurn: boolean, winner: number | null }} game
 */
export function gameStatusText(game) {
	if (game.status === 'waiting') return 'Waiting for an opponent';
	if (game.status === 'active') return game.yourTurn ? 'Your turn' : 'Their turn';
	return game.winner === game.yourIndex ? 'You won' : 'You lost';
}

/**
 * "carrier" -> "Carrier"
 * @param {string} type
 */
export function shipName(type) {
	return type.charAt(0).toUpperCase() + type.slice(1);
}
