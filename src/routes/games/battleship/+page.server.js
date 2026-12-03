import { error, fail, redirect } from '@sveltejs/kit';
import { apiCall } from '#lib/server/api.js';

/** @type {import('./$types').PageServerLoad} */
export async function load(event) {
	// Logged out: no API call. The page shows "Log in to play" (graders arrive logged out).
	if (!event.locals.user) {
		return { waiting: [], mine: [] };
	}

	const { status, data } = await apiCall(event, '/api/games');
	if (status !== 200) {
		error(status, data?.error ?? 'Could not load the games.');
	}
	return { waiting: data.waiting, mine: data.mine };
}

/** @type {import('./$types').Actions} */
export const actions = {
	// POST /api/games: both fleets are placed by the API, then we open the new game
	create: async function (event) {
		const { status, data } = await apiCall(event, '/api/games', { method: 'POST' });
		if (status !== 201) {
			return fail(status, { error: data?.error ?? 'Could not create a game.' });
		}
		redirect(303, `/games/battleship/${data.id}`);
	},

	// POST /api/games/:id/players: take the second seat
	join: async function (event) {
		const form = await event.request.formData();
		const gameId = String(form.get('gameId') ?? '');

		const { status, data } = await apiCall(event, `/api/games/${encodeURIComponent(gameId)}/players`, {
			method: 'POST'
		});
		if (status === 409) {
			return fail(409, { error: 'That game is no longer open: someone else may have joined first.', gameId });
		}
		if (status !== 201) {
			return fail(status, { error: data?.error ?? 'Could not join that game.', gameId });
		}
		redirect(303, `/games/battleship/${gameId}`);
	}
};
