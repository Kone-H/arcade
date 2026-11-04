<script>
	import '../app.css';
	import favicon from '#lib/assets/favicon.svg';
	import NavBar from '#lib/components/layout/NavBar.svelte';

	/** @type {{children: import('svelte').Snippet}} */
	let { children } = $props();

	/** @type {{ id: import('$app/types').RouteId, label: string }[]} */
	const links = [
		{ id: '/', label: 'Welcome Page' },
		{ id: '/crossword', label: 'Puzzle Game' },
		{ id: '/2048', label: '2048' },
		{ id: '/about', label: 'About Me' },
		{ id: '/contact', label: 'Contact Me' }
	];
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<NavBar {links} />

<main>
	{@render children()}
</main>