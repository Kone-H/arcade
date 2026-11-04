<script>
	/** @type {{ title?: string, children: import('svelte').Snippet }} */
	let { title, children } = $props();
</script>

<section class="card">
	{#if title}
		<h2>{title}</h2>
	{/if}
	{@render children()}
</section>

<style>
	.card {
		background-color: var(--color-surface);
		border: 2px solid var(--color-border);
		border-radius: var(--radius);
		padding: var(--space-2) var(--space-5);
		margin-bottom: var(--space-5);
	}
</style>