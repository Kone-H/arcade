<script>
	import '../app.css';
	import favicon from '#lib/assets/favicon.svg';
	import NavBar from '#lib/components/layout/NavBar.svelte';

	/** @type {{ data: import('./$types').LayoutData, children: import('svelte').Snippet }} */
	let { data, children } = $props();

	/** @type {{ id: Exclude<import('$app/types').RouteId, '/games/battleship/[id]'>, label: string }[]} */
	const links = [
		{ id: '/', label: 'Welcome Page' },
		{ id: '/crossword', label: 'Puzzle Game' },
		{ id: '/2048', label: '2048' },
		{ id: '/games/battleship', label: 'Battleship' },
		{ id: '/about', label: 'About Me' },
		{ id: '/contact', label: 'Contact Me' }
	];
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<NavBar {links} user={data.user} />

<main>
	{@render children()}
</main>