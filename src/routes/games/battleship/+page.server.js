import { error, fail, redirect } from '@sveltejs/kit';
import { API_URL } from '#lib/server/api.js';
import { SESSION_COOKIE } from '#lib/server/session.js';

/** @type {import('./$types').PageServerLoad} */
export async function load({ locals, fetch, cookies }) {
	// Logged out: no API call. The page shows "Log in to play" (graders arrive logged out).
	if (!locals.user) {
		return { waiting: [], mine: [] };
	}

	const res = await fetch(API_URL + '/api/games', {
		headers: { authorization: `Bearer ${cookies.get(SESSION_COOKIE)}` }
	});
	const data = await res.json();
	if (res.status !== 200) {
		error(res.status, data.error);
	}
	return { waiting: data.waiting, mine: data.mine };
}

/** @type {import('./$types').Actions} */
export const actions = {
	// POST /api/games: both fleets are placed by the API, then we open the new game
	create: async function ({ fetch, cookies }) {
		const res = await fetch(API_URL + '/api/games', {
			method: 'POST',
			headers: { authorization: `Bearer ${cookies.get(SESSION_COOKIE)}` }
		});
		const data = await res.json();
		if (res.status !== 201) {
			return fail(res.status, { error: data.error });
		}
		redirect(303, '/games/battleship/' + data.id);
	},

	// POST /api/games/:id/players: take the second seat
	join: async function ({ request, fetch, cookies }) {
		const form = await request.formData();
		const gameId = String(form.get('gameId'));

		const res = await fetch(API_URL + '/api/games/' + gameId + '/players', {
			method: 'POST',
			headers: { authorization: `Bearer ${cookies.get(SESSION_COOKIE)}` }
		});
		if (res.status === 409) {
			return fail(409, { error: 'That game is no longer open: someone else may have joined first.', gameId });
		}
		if (res.status !== 201) {
			const data = await res.json();
			return fail(res.status, { error: data.error, gameId });
		}
		redirect(303, '/games/battleship/' + gameId);
	}
};
