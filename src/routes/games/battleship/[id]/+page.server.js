import { error, fail } from '@sveltejs/kit';
import { API_URL } from '#lib/server/api.js';
import { SESSION_COOKIE } from '#lib/server/session.js';

/** What each API error means for someone opening a game link. */
const LOAD_ERRORS = {
	400: 'That is not a valid game link.',
	401: 'Log in to see a game that is still being played. Finished games are public.',
	403: 'Only the two players can see this game until it is over.',
	404: 'There is no game at this link.'
};

/** @type {import('./$types').PageServerLoad} */
export async function load({ params, fetch, cookies }) {
	const sessionId = cookies.get(SESSION_COOKIE);
	const res = await fetch(API_URL + '/api/games/' + params.id, {
		headers: sessionId ? { authorization: `Bearer ${sessionId}` } : {}
	});
	const data = await res.json();
	if (res.status !== 200) {
		error(res.status, LOAD_ERRORS[/** @type {keyof LOAD_ERRORS} */ (res.status)] ?? data.error);
	}
	return { game: data };
}

/** @type {import('./$types').Actions} */
export const actions = {
	// POST /api/games/:id/shots. The API decides hit, miss, sunk and game over;
	// after this action, load runs again and the page shows the new boards.
	shoot: async function ({ request, params, fetch, cookies }) {
		const form = await request.formData();
		const x = Number(form.get('x'));
		const y = Number(form.get('y'));

		const res = await fetch(API_URL + '/api/games/' + params.id + '/shots', {
			method: 'POST',
			headers: {
				'content-type': 'application/json',
				authorization: `Bearer ${cookies.get(SESSION_COOKIE)}`
			},
			body: JSON.stringify({ x, y })
		});
		const data = await res.json();
		if (res.status === 201) {
			return { shot: { x, y, result: data.result, sunk: data.sunk, gameOver: data.gameOver } };
		}
		if (res.status === 409) {
			return fail(409, { error: 'That square was already fired at, or it is not your turn.' });
		}
		return fail(res.status, { error: data.error });
	}
};
