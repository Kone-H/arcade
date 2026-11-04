<script>
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
</script>

<svelte:head>
	<title>{page.status} - Kehan</title>
</svelte:head>

<h1>{page.status}</h1>
<p>{page.error?.message}</p>
<p><a href={resolve('/')}>Back to the welcome page</a></p>