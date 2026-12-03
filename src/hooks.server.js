import { apiFetch } from '#lib/server/api.js';
import { SESSION_COOKIE, clearSessionCookie } from '#lib/server/session.js';

/** How long a page waits for /me before treating the visitor as logged out. */
const ME_TIMEOUT_MS = 5000;

/** @type {import('@sveltejs/kit/hooks').Handle} */
export async function handle({ event, resolve }) {
	event.locals.user = null;

	const sessionId = event.cookies.get(SESSION_COOKIE);
	if (sessionId) {
		try {
			const { status, data } = await apiFetch(event.fetch, '/api/auth/me', {
				sessionId,
				timeoutMs: ME_TIMEOUT_MS
			});
			if (status === 200) {
				event.locals.user = data.user;
			} else if (status === 401) {
				// the session expired or was logged out elsewhere: drop the stale cookie
				clearSessionCookie(event.cookies);
			}
		} catch {
			// API asleep, slow or unreachable: show this page as logged out instead of an error.
			// The cookie is kept, so the next request can still find the session.
		}
	}

	return resolve(event);
}
