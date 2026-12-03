<script>
	import { page } from '$app/state';
	import { resolve } from '$app/paths';

	/**
	 * @type {{
	 *   links: { id: Exclude<import('$app/types').RouteId, '/games/battleship/[id]'>, label: string }[],
	 *   user: { username: string } | null
	 * }}
	 */
	let { links, user } = $props();
</script>

<nav class="navBar">
	<p>Navigation bar for Kehan's site</p>
	<ul>
		{#each links as link (link.id)}
			<li>
				<a href={resolve(link.id)} aria-current={page.route.id === link.id ? 'page' : undefined}>
					{link.label}
				</a>
			</li>
		{/each}
	</ul>

	<div class="account">
		{#if user}
			<p>Logged in as <strong>{user.username}</strong></p>
			<!-- logging out changes data, so it is a POST form, never a link -->
			<form method="POST" action={resolve('/logout')}>
				<button type="submit">Log out</button>
			</form>
		{:else}
			<a href={resolve('/login')} aria-current={page.route.id === '/login' ? 'page' : undefined}>
				Log in
			</a>
			<a href={resolve('/register')} aria-current={page.route.id === '/register' ? 'page' : undefined}>
				Register
			</a>
		{/if}
	</div>
</nav>

<style>
	.navBar {
		position: sticky;
		top: var(--space-2);
		/* stay on top of the page content when scrolling */
		z-index: 1;
		border: 2px solid var(--color-border);
		border-radius: var(--radius);
		background-color: var(--color-nav-bg);
		color: var(--color-nav-text);
	}

	p {
		margin: var(--space-2) var(--space-3) 0;
	}

	ul {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-2) var(--space-5);
		margin: 0;
		padding: var(--space-1) var(--space-3);
		list-style: none;
	}

	a {
		display: inline-block;
		padding: var(--space-3) var(--space-1);
		color: var(--color-nav-text);
	}

	a[aria-current='page'] {
		color: var(--color-nav-current);
	}

	a:focus-visible,
	button:focus-visible {
		outline-color: var(--color-nav-current);
	}

	.account {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--space-2) var(--space-5);
		padding: 0 var(--space-3) var(--space-2);
		border-top: 1px solid var(--color-nav-text);
	}

	.account p {
		margin: var(--space-2) 0 0;
	}

	form {
		margin: var(--space-2) 0 0;
	}

	button {
		padding: var(--space-2) var(--space-3);
		font: inherit;
		background-color: transparent;
		color: var(--color-nav-text);
		border: 2px solid var(--color-nav-text);
		border-radius: var(--radius);
		cursor: pointer;
	}
</style>
