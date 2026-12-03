import { redirect } from '@sveltejs/kit';
import { apiFetch } from '#lib/server/api.js';
import { SESSION_COOKIE, clearSessionCookie } from '#lib/server/session.js';

// An action-only route: the NavBar posts its Log out form here. There is no page to show.

/** A plain visit to /logout (GET) does nothing and goes home: logging out needs a POST. */
export function load() {
	redirect(303, '/');
}

/** @type {import('./$types').Actions} */
export const actions = {
	default: async function ({ fetch, cookies }) {
		const sessionId = cookies.get(SESSION_COOKIE);
		if (sessionId) {
			try {
				// the API deletes the session, so this id stops working everywhere
				await apiFetch(fetch, '/api/auth/logout', { method: 'POST', sessionId });
			} catch {
				// API unreachable: still log out of this browser
			}
		}
		clearSessionCookie(cookies);
		redirect(303, '/');
	}
};
