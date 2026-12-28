<script>
	import achievements from '#lib/data/achievements.json';
	import Media from '#lib/components/Media.svelte';
	import Splits from '#lib/components/Splits.svelte';
	import Bricks from '#lib/components/Bricks.svelte';
	import Todo from '#lib/components/Todo.svelte';

	let picked = $state(0);
	const a = $derived(achievements[picked]);
</script>

<div class="page-grid hall">
	<div class="head">
		<h1 class="glow" aria-label="hall of fame" data-quiet><span class="gothic">hall of fame</span></h1>
		<ul>
			{#each achievements as one, i}
				<li>
					<button class="window" aria-pressed={picked === i} onclick={() => (picked = i)}>
						<span class="gothic small">{one.mark}</span><span class="pixel">{one.short}</span>
					</button>
				</li>
			{/each}
		</ul>
	</div>

	<div class="main {a.format ?? 'plain'}">
		<div class="window story">
			<p class="bar">{a.title}</p>
			<div class="stack pane">
				{#each achievements as one, i}
					<article class:on={picked === i}>
						<p class="glow"><span class="gothic mark">{one.mark}</span></p>
						<h2 class="pixel">{one.title}</h2>
						<p>{one.story}</p>
						{#if one.date}<p class="pixel date">{one.date}</p>{:else}<Todo file="achievements.json" field="date" />{/if}
					</article>
				{/each}
			</div>
		</div>
		{#key picked}
			{#if a.format === 'splits'}<Splits name={a.title} groups={a.groups} />
			{:else if a.format === 'lego'}<Bricks />
			{:else}<div class="proof"><Media id={a.id} name={a.title} scene="sparkle" /></div>{/if}
		{/key}
	</div>
</div>

<style>
	.hall {
		grid-template-rows: auto minmax(0, 1fr);
	}
	ul {
		display: grid;
		grid-template-columns: repeat(4, auto);
		gap: 0.7em;
	}
	button {
		display: grid;
		grid-template-columns: auto minmax(0, 1fr);
		align-items: center;
		gap: 0.7em;
		width: 100%;
		height: 100%;
		padding: 0.4em 0.8em;
	}
	button .gothic {
		font-size: 2.4em;
		margin-block: 0 -0.1em;
	}
	button .pixel {
		font-size: 1.2em;
	}
	button:hover {
		border-color: var(--glare);
		color: var(--glare);
	}
	button[aria-pressed='true'] {
		color: #fff;
		border-color: var(--red);
		background: var(--red);
	}
	.main {
		min-height: 24em;
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 1.7fr);
		gap: 2em;
	}
	.splits,
	.lego {
		grid-template-columns: minmax(0, 1fr) minmax(0, 2.7fr);
	}
	.story {
		align-self: start;
	}
	.proof :global(.area) {
		align-items: start;
	}
	article {
		display: grid;
		gap: 0.6em;
		align-content: start;
	}
	.mark {
		font-size: 9em;
		color: var(--glare);
	}
	h2.pixel {
		font-size: 2em;
	}
	.date {
		font-size: 1.4em;
		color: var(--ash);
	}
	.proof {
		display: grid;
		min-height: 12em;
	}

	@media (max-aspect-ratio: 9/10) {
		ul {
			width: 100%;
			grid-template-columns: repeat(2, minmax(0, 1fr));
			gap: 0.5em;
		}
		button {
			padding: 0.2em 0.6em;
			gap: 0.6em;
		}
		button .gothic {
			font-size: 1.9em;
		}
		button .pixel {
			font-size: 1.15em;
		}
		.main,
		.splits,
		.lego {
			grid-template: auto minmax(0, 1fr) / minmax(0, 1fr);
			gap: 0.9em;
		}
		article {
			gap: 0.3em;
		}
		/* the button and the window's title say both already */
		article .glow,
		h2.pixel {
			display: none;
		}
	}
	@media (max-height: 480px) and (min-aspect-ratio: 9/10) {
		ul {
			gap: 0.4em;
		}
		button {
			padding: 0.1em 0.5em;
		}
		button .gothic {
			font-size: 1.6em;
		}
		button .pixel {
			font-size: 1em;
		}
		.main {
			min-height: 16em;
			gap: 1.2em;
		}
		.mark {
			font-size: 4em;
		}
		article {
			gap: 0.25em;
		}
		h2.pixel {
			display: none;
		}
	}
</style>
