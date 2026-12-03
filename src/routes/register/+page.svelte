<script>
	import { resolve } from '$app/paths';
	import Card from '#lib/components/layout/Card.svelte';
	import AuthForm from '#lib/components/auth/AuthForm.svelte';

	/** @type {import('./$types').PageProps} */
	let { form } = $props();
</script>

<svelte:head>
	<title>Register - Kehan</title>
</svelte:head>

<h1>Register</h1>

<Card>
	<AuthForm
		{form}
		submitLabel="Create account"
		pendingLabel="Creating account…"
		passwordAutocomplete="new-password"
		passwordHint="At least 8 characters. Other players will see the part of your email before the @."
	/>
	<p>Already have an account? <a href={resolve('/login')}>Log in</a></p>
</Card>
