<script>
	import { resolve } from '$app/paths';
	import Card from '#lib/components/layout/Card.svelte';
	import AuthForm from '#lib/components/auth/AuthForm.svelte';

	/** @type {import('./$types').PageProps} */
	let { form } = $props();
</script>

<svelte:head>
	<title>Log in - Kehan</title>
</svelte:head>

<h1>Log in</h1>

<Card>
	<AuthForm
		{form}
		submitLabel="Log in"
		pendingLabel="Logging in…"
		passwordAutocomplete="current-password"
	/>
	<p>No account yet? <a href={resolve('/register')}>Register</a></p>
</Card>
