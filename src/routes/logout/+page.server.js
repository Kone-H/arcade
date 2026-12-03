import { redirect } from '@sveltejs/kit';
import { API_URL } from '#lib/server/api.js';
import { SESSION_COOKIE, clearSessionCookie } from '#lib/server/session.js';

// An action-only route: the NavBar posts its Log out form here. There is no page to show.

/** @type {import('./$types').Actions} */
export const actions = {
	default: async function ({ fetch, cookies }) {
		const sessionId = cookies.get(SESSION_COOKIE);
		if (sessionId) {
			// the API deletes the session, so this id stops working everywhere
			await fetch(API_URL + '/api/auth/logout', {
				method: 'POST',
				headers: { authorization: `Bearer ${sessionId}` }
			});
		}
		clearSessionCookie(cookies);
		redirect(303, '/');
	}
};
