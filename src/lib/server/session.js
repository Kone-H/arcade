import { dev } from '$app/env';

/** The one cookie the browser holds: the session id from the API's login. */
export const SESSION_COOKIE = 'sid';

/** Same lifetime as the session in the API: 7 days, in seconds. */
const SESSION_MAX_AGE = 60 * 60 * 24 * 7;

/**
 * Stores the session id in SvelteKit's own cookie.
 * httpOnly: page scripts cannot read it. secure: HTTPS only, except on the dev server.
 * sameSite 'lax': other sites cannot send it with their form posts.
 * @param {import('@sveltejs/kit').Cookies} cookies
 * @param {string} sessionId
 */
export function setSessionCookie(cookies, sessionId) {
	cookies.set(SESSION_COOKIE, sessionId, {
		path: '/',
		httpOnly: true,
		secure: !dev,
		sameSite: 'lax',
		maxAge: SESSION_MAX_AGE
	});
}

/**
 * @param {import('@sveltejs/kit').Cookies} cookies
 */
export function clearSessionCookie(cookies) {
	cookies.delete(SESSION_COOKIE, { path: '/' });
}
