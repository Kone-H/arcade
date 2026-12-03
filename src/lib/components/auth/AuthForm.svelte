<script>
	import { enhance } from '$app/forms';

	/**
	 * @type {{
	 *   submitLabel: string,
	 *   pendingLabel: string,
	 *   passwordAutocomplete: 'current-password' | 'new-password',
	 *   passwordHint?: string,
	 *   form: { error?: string, email?: string } | null | undefined
	 * }}
	 */
	let { submitLabel, pendingLabel, passwordAutocomplete, passwordHint, form } = $props();

	let pending = $state(false);
</script>

<form
	method="POST"
	use:enhance={() => {
		pending = true;
		return async ({ update }) => {
			await update();
			pending = false;
		};
	}}
>
	<label>
		Email
		<input name="email" type="email" autocomplete="email" required value={form?.email ?? ''} />
	</label>

	<label>
		Password
		<input
			name="password"
			type="password"
			autocomplete={passwordAutocomplete}
			required
			minlength="8"
			aria-describedby={passwordHint ? 'password-hint' : undefined}
		/>
	</label>
	{#if passwordHint}
		<p id="password-hint" class="hint">{passwordHint}</p>
	{/if}

	{#if form?.error}
		<p class="error" role="alert">{form.error}</p>
	{/if}

	<button type="submit" disabled={pending}>{pending ? pendingLabel : submitLabel}</button>
</form>

<style>
	form {
		display: flex;
		flex-direction: column;
		gap: var(--space-3);
		padding: var(--space-3) 0;
	}

	label {
		display: flex;
		flex-direction: column;
		gap: var(--space-1);
		font-weight: bold;
	}

	input {
		padding: var(--space-2);
		font: inherit;
		border: 2px solid var(--color-border);
		border-radius: var(--radius);
	}

	.hint {
		margin: calc(-1 * var(--space-2)) 0 0;
		font-size: var(--text-sm);
	}

	.error {
		margin: 0;
		padding: var(--space-2) var(--space-3);
		border: 2px solid var(--color-error);
		border-radius: var(--radius);
		color: var(--color-error);
		font-weight: bold;
	}

	button {
		align-self: flex-start;
		padding: var(--space-2) var(--space-5);
		font: inherit;
		font-weight: bold;
		background-color: var(--color-accent);
		color: var(--color-text);
		border: 2px solid var(--color-border);
		border-radius: var(--radius);
		cursor: pointer;
	}

	button:disabled {
		cursor: progress;
		opacity: 0.7;
	}
</style>
