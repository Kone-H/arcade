// Server-only: anything in src/lib/server can only be imported by server code,
// so the API's address never reaches the browser and the browser never calls the API.

import { SESSION_COOKIE } from '#lib/server/session.js';

/** Shown when the API cannot be reached, for example while a free Render service wakes up. */
export const API_DOWN = 'The server is not responding right now. Wait a moment and try again.';

/** Where the Hono API lives. Set API_URL on Render; locally it falls back to the dev API. */
export const API_URL = process.env.API_URL ?? 'http://localhost:3000';

/**
 * Calls the API from the SvelteKit server.
 * Sends the session id as `Authorization: Bearer <sessionId>` when there is one.
 * Never throws for an HTTP error status: 4xx and 5xx come back as `{ status, data }`
 * for the caller to handle. It does throw if the API cannot be reached or takes
 * longer than `timeoutMs`.
 * @param {typeof fetch} fetch the `fetch` SvelteKit passes to load, actions and hooks
 * @param {string} path for example '/api/auth/me'
 * @param {{ method?: string, body?: unknown, sessionId?: string | null, timeoutMs?: number }} [options]
 * @returns {Promise<{ status: number, data: any }>}
 */
export async function apiFetch(fetch, path, { method = 'GET', body, sessionId, timeoutMs = 60_000 } = {}) {
	/** @type {Record<string, string>} */
	const headers = {};
	if (body !== undefined) headers['Content-Type'] = 'application/json';
	if (sessionId) headers.Authorization = `Bearer ${sessionId}`;

	const response = await fetch(API_URL + path, {
		method,
		headers,
		body: body === undefined ? undefined : JSON.stringify(body),
		// a free Render API can take 30-60 s to wake up, so the default waits that long
		signal: AbortSignal.timeout(timeoutMs)
	});

	let data = null;
	try {
		data = await response.json();
	} catch {
		// not JSON (for example an HTML error page from a proxy)
	}
	return { status: response.status, data };
}

/**
 * apiFetch for a load or action: uses the event's fetch and the visitor's sid cookie,
 * and turns "API unreachable" into a 503 result instead of an exception,
 * so every caller only has to look at `status`.
 * @param {{ fetch: typeof fetch, cookies: import('@sveltejs/kit').Cookies }} event
 * @param {string} path
 * @param {{ method?: string, body?: unknown }} [options]
 * @returns {Promise<{ status: number, data: any }>}
 */
export async function apiCall(event, path, options = {}) {
	try {
		return await apiFetch(event.fetch, path, { ...options, sessionId: event.cookies.get(SESSION_COOKIE) });
	} catch {
		return { status: 503, data: { error: API_DOWN } };
	}
}
