<script>
	import Card from '#lib/components/layout/Card.svelte';
</script>

<svelte:head>
	<title>Contact Me - Kehan</title>
</svelte:head>

<h1>Contact Me</h1>

<Card>
	<article class="contact">
		<h3>Email</h3>
		<p>kehannhuang@gmail.com</p>

		<h3>GitHub</h3>
		<p><a href="https://github.com/Kone-H">github.com/Kone-H</a></p>

		<h3>LinkedIn</h3>
		<p><a href="https://www.linkedin.com/in/kehan-huang/">linkedin.com/in/kehan-huang</a></p>

		<h3>Tel</h3>
		<p>425-463-6426</p>
	</article>
</Card>

<style>
	.contact h3 {
		margin-top: var(--space-2);
	}

	.contact p {
		margin-left: var(--space-5);
	}
</style>