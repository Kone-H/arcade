import { error, fail } from '@sveltejs/kit';
import { apiCall } from '#lib/server/api.js';

/** What each API error means for someone opening a game link. */
const LOAD_ERRORS = {
	400: 'That is not a valid game link.',
	401: 'Log in to see a game that is still being played. Finished games are public.',
	403: 'Only the two players can see this game until it is over.',
	404: 'There is no game at this link.'
};

/** @type {import('./$types').PageServerLoad} */
export async function load(event) {
	const { status, data } = await apiCall(event, `/api/games/${encodeURIComponent(event.params.id)}`);
	if (status !== 200) {
		error(status, LOAD_ERRORS[/** @type {keyof LOAD_ERRORS} */ (status)] ?? data?.error ?? 'Could not load this game.');
	}
	return { game: data };
}

/**
 * Reads a hidden x or y field. A missing or empty field becomes NaN, so the API answers 400
 * (Number('') would be 0 and silently fire at A1).
 * @param {FormData} form
 * @param {string} name
 */
function readCoordinate(form, name) {
	const value = form.get(name);
	return typeof value === 'string' && value !== '' ? Number(value) : Number.NaN;
}

/** @type {import('./$types').Actions} */
export const actions = {
	// POST /api/games/:id/shots. The API decides hit, miss, sunk and game over;
	// after this action, load runs again and the page shows the new boards.
	shoot: async function (event) {
		const form = await event.request.formData();
		const x = readCoordinate(form, 'x');
		const y = readCoordinate(form, 'y');

		const { status, data } = await apiCall(event, `/api/games/${encodeURIComponent(event.params.id)}/shots`, {
			method: 'POST',
			body: { x, y }
		});
		if (status === 201) {
			return { shot: { x, y, result: data.result, sunk: data.sunk, gameOver: data.gameOver } };
		}
		if (status === 409) {
			return fail(409, { error: 'That square was already fired at, or it is not your turn.' });
		}
		return fail(status, { error: data?.error ?? 'Could not fire that shot.' });
	}
};
