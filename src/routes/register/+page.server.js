import { fail, redirect } from '@sveltejs/kit';
import { API_DOWN, apiFetch } from '#lib/server/api.js';
import { logIn, readCredentials } from '#lib/server/auth-form.js';
import { setSessionCookie } from '#lib/server/session.js';

/** @type {import('./$types').Actions} */
export const actions = {
	default: async function ({ request, fetch, cookies }) {
		const { email, password } = await readCredentials(request);

		// 1. create the account (signup does not log in)
		let signup;
		try {
			signup = await apiFetch(fetch, '/api/auth/signup', { method: 'POST', body: { email, password } });
		} catch {
			return fail(503, { error: API_DOWN, email });
		}
		if (signup.status !== 201) {
			// 400 invalid input or 409 email already registered: show the API's message
			return fail(signup.status, { error: signup.data?.error ?? 'Something went wrong', email });
		}

		// 2. log in with a second, separate call
		const { sessionId, failure } = await logIn(fetch, email, password);
		if (failure) return failure;

		setSessionCookie(cookies, sessionId);
		redirect(303, '/games/battleship');
	}
};
