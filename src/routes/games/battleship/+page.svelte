<script>
	import { enhance } from '$app/forms';
	import { resolve } from '$app/paths';
	import Card from '#lib/components/layout/Card.svelte';
	import { gameStatusText } from '#lib/battleship/labels.js';

	/** @type {import('./$types').PageProps} */
	let { data, form } = $props();

	let creating = $state(false);
	/** @type {string | null} the game whose Join button is waiting for the server */
	let joiningId = $state(null);
</script>

<svelte:head>
	<title>Battleship - Kehan</title>
</svelte:head>

<h1>Battleship</h1>

{#if !data.user}
	<Card>
		<p>
			Log in to play: <a href={resolve('/login')}>Log in</a> or
			<a href={resolve('/register')}>create an account</a>.
		</p>
		<p>Anyone can look at a finished game from its link.</p>
	</Card>
{:else}
	<Card>
		<form
			method="POST"
			action="?/create"
			use:enhance={() => {
				creating = true;
				return async ({ update }) => {
					await update();
					creating = false;
				};
			}}
		>
			<p>Start a new game: your fleet and your opponent's are placed at random.</p>
			<button type="submit" disabled={creating}>{creating ? 'Creating…' : 'Create game'}</button>
		</form>
		{#if form?.error}
			<p class="error" role="alert">{form.error}</p>
		{/if}
	</Card>

	<Card title="Waiting for a second player">
		{#if data.waiting.length === 0}
			<p>No games are waiting for a player right now. Create one and ask a friend to join.</p>
		{:else}
			<ul class="games">
				{#each data.waiting as game (game.id)}
					<li>
						<span>{game.players[0]}'s game</span>
						<form
							method="POST"
							action="?/join"
							use:enhance={() => {
								joiningId = game.id;
								return async ({ update }) => {
									await update();
									joiningId = null;
								};
							}}
						>
							<input type="hidden" name="gameId" value={game.id} />
							<button type="submit" disabled={joiningId !== null}>
								{joiningId === game.id ? 'Joining…' : 'Join'}
								<span class="visually-hidden">{game.players[0]}'s game</span>
							</button>
						</form>
					</li>
				{/each}
			</ul>
		{/if}
	</Card>

	<Card title="Your games">
		{#if data.mine.length === 0}
			<p>You are not in any games yet.</p>
		{:else}
			<ul class="games">
				{#each data.mine as game (game.id)}
					<li>
						<a href={resolve('/games/battleship/[id]', { id: game.id })}>
							{game.players[0]} vs {game.players[1] ?? '(no opponent yet)'}
						</a>
						<span class="status status-{game.status}">{gameStatusText(game)}</span>
					</li>
				{/each}
			</ul>
		{/if}
	</Card>
{/if}

<style>
	form {
		margin: var(--space-2) 0;
	}

	form p {
		margin-top: 0;
	}

	.games {
		margin: 0 0 var(--space-3);
		padding: 0;
		list-style: none;
	}

	.games li {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-2);
		padding: var(--space-2) 0;
		border-bottom: 1px solid var(--color-border);
	}

	.games li:last-child {
		border-bottom: none;
	}

	.games form {
		margin: 0;
	}

	.status {
		font-weight: bold;
	}

	button {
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

	.error {
		padding: var(--space-2) var(--space-3);
		border: 2px solid var(--color-error);
		border-radius: var(--radius);
		color: var(--color-error);
		font-weight: bold;
	}
</style>
