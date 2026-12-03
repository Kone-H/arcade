import { fail } from '@sveltejs/kit';
import { API_URL } from '#lib/server/api.js';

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
	const res = await fetch(API_URL + '/api/auth/login', {
		method: 'POST',
		headers: { 'content-type': 'application/json' },
		body: JSON.stringify({ email, password })
	});
	const data = await res.json();
	if (res.status === 200) {
		return { sessionId: /** @type {string} */ (data.sessionId) };
	}
	if (res.status === 401) {
		return { failure: fail(401, { error: 'Invalid email or password', email }) };
	}
	return { failure: fail(res.status, { error: data.error, email }) };
}
