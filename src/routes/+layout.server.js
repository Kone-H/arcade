/** @type {import('./$types').LayoutServerLoad} */
export function load({ locals }) {
	// hooks.server.js filled locals.user from the sid cookie on this request.
	// Every page's data is readable in the browser, so send only what the pages show.
	const user = locals.user ? { id: locals.user.id, username: locals.user.username } : null;
	return { user };
}
