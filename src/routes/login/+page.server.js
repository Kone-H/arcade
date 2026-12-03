import { redirect } from '@sveltejs/kit';
import { logIn, readCredentials } from '#lib/server/auth-form.js';
import { setSessionCookie } from '#lib/server/session.js';

/** @type {import('./$types').Actions} */
export const actions = {
	default: async function ({ request, fetch, cookies }) {
		const { email, password } = await readCredentials(request);

		const { sessionId, failure } = await logIn(fetch, email, password);
		if (failure) return failure;

		setSessionCookie(cookies, sessionId);
		redirect(303, '/games/battleship');
	}
};
