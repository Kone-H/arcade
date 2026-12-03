import { API_URL } from '#lib/server/api.js';
import { SESSION_COOKIE } from '#lib/server/session.js';

/** @type {import('@sveltejs/kit/hooks').Handle} */
export async function handle({ event, resolve }) {
	event.locals.user = null;

	const sessionId = event.cookies.get(SESSION_COOKIE);
	if (sessionId) {
		const res = await event.fetch(API_URL + '/api/auth/me', {
			headers: { authorization: `Bearer ${sessionId}` }
		});
		if (res.status === 200) {
			event.locals.user = (await res.json()).user;
		}
	}

	return resolve(event);
}
