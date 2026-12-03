<script>
	/**
	 * Whose turn it is, or who won. Plain text, so screen readers get it too.
	 * @type {{ game: { status: string, players: (string | null)[], yourIndex: number, yourTurn: boolean, winner: number | null } }}
	 */
	let { game } = $props();

	const isPlayer = $derived(game.yourIndex !== -1);
	const opponent = $derived(isPlayer ? game.players[1 - game.yourIndex] : null);
</script>

{#if game.status === 'done'}
	{#if !isPlayer}
		<p class="banner">{game.players[game.winner ?? 0]} won this game.</p>
	{:else if game.winner === game.yourIndex}
		<p class="banner win">You won! You sank {opponent}'s whole fleet.</p>
	{:else}
		<p class="banner lose">You lost. {opponent} sank your whole fleet.</p>
	{/if}
	<p>This game is over. The boards below show where every ship was.</p>
{:else if game.status === 'waiting'}
	<p class="turn">Waiting for a second player to join. Your game is listed in the Battleship lobby.</p>
{:else if game.yourTurn}
	<p class="turn">Your turn: choose a square on {opponent}'s board.</p>
{:else}
	<p class="turn">{opponent}'s turn. Reload the page to see their move.</p>
{/if}

<style>
	.turn {
		font-size: var(--text-lg);
		font-weight: bold;
		text-align: center;
	}

	.banner {
		padding: var(--space-3);
		font-size: var(--text-xl);
		font-weight: bold;
		text-align: center;
		border: 2px solid var(--color-border);
		border-radius: var(--radius);
	}

	.win {
		background-color: var(--banner-win-bg);
		color: var(--banner-win);
	}

	.lose {
		background-color: var(--banner-lose-bg);
		color: var(--banner-lose);
	}
</style>
