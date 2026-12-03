import { fail } from '@sveltejs/kit';
import { apiFetch } from '#lib/server/api.js';

/** Shown when the API cannot be reached, for example while a free Render service wakes up. */
export const API_DOWN = 'The server is not responding right now. Wait a moment and try again.';

/**
 * Reads the email and password fields from a submitted form.
 * @param {Request} request
 */
export async function readCredentials(request) {
	const form = await request.formData();
	return {
		email: String(form.get('email') ?? '').trim(),
		password: String(form.get('password') ?? '')
	};
}

/**
 * Logs in through the API. Returns the session id, or a `fail()` for the form to show.
 * The form gets the email back so the user does not retype it; never the password.
 * @param {typeof fetch} fetch
 * @param {string} email
 * @param {string} password
 */
export async function logIn(fetch, email, password) {
	let result;
	try {
		result = await apiFetch(fetch, '/api/auth/login', { method: 'POST', body: { email, password } });
	} catch {
		return { failure: fail(503, { error: API_DOWN, email }) };
	}
	if (result.status === 200) {
		return { sessionId: /** @type {string} */ (result.data.sessionId) };
	}
	if (result.status === 401) {
		return { failure: fail(401, { error: 'Invalid email or password', email }) };
	}
	return { failure: fail(result.status, { error: result.data?.error ?? 'Something went wrong', email }) };
}
