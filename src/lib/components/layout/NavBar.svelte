<script>
	import { page } from '$app/state';
	import { resolve } from '$app/paths';

	/**
	 * @type {{
	 *   links: { id: import('$app/types').RouteId, label: string }[],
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
	{#if user}
		<p class="user">Logged in as <strong>{user.username}</strong></p>
	{/if}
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

	.user {
		margin: 0 var(--space-3) var(--space-2);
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

	a:focus-visible {
		outline-color: var(--color-nav-current);
	}
</style>