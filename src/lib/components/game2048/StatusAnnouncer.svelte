<script>
	/** @type {{ message: string }} */
	let { message } = $props();
</script>

<!-- always rendered, so screen readers hear every change -->
<p class="visually-hidden" role="status" aria-live="polite">{message}</p>

<style>
	.visually-hidden {
		position: absolute;
		width: 1px;
		height: 1px;
		margin: -1px;
		overflow: hidden;
		clip-path: inset(50%);
		white-space: nowrap;
	}
</style>