import { fail, redirect } from '@sveltejs/kit';
import { API_URL } from '#lib/server/api.js';
import { logIn, readCredentials } from '#lib/server/auth-form.js';
import { setSessionCookie } from '#lib/server/session.js';

/** @type {import('./$types').Actions} */
export const actions = {
	default: async function ({ request, fetch, cookies }) {
		const { email, password } = await readCredentials(request);

		// 1. create the account (signup does not log in)
		const res = await fetch(API_URL + '/api/auth/signup', {
			method: 'POST',
			headers: { 'content-type': 'application/json' },
			body: JSON.stringify({ email, password })
		});
		if (res.status !== 201) {
			// 400 invalid input or 409 email already registered: show the API's message
			const data = await res.json();
			return fail(res.status, { error: data.error, email });
		}

		// 2. log in with a second, separate call
		const { sessionId, failure } = await logIn(fetch, email, password);
		if (failure) return failure;

		setSessionCookie(cookies, sessionId);
		redirect(303, '/games/battleship');
	}
};
