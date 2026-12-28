<script>
	import games from '#lib/data/games.json';
	import Gallery from '#lib/components/Gallery.svelte';
	import Todo from '#lib/components/Todo.svelte';

	const all = [...games.main, ...games.enjoyed];
	let picked = $state(all[0].id);
	const place = $derived(all.findIndex((g) => g.id === picked));
	const scenes = ['tunnel', 'void', 'sparkle']; // for games with no pictures yet
	const last = games.main.length - 1;
	// "8/10, but..." shows the score large and the rest after it
	const score = (rating) => rating.match(/^[\d.]+\s*\/\s*10/)?.[0] ?? '';
	// first place is set largest, the rest step down
	const size = (i) => (3.3 - (i / Math.max(last, 1)) * 1.2).toFixed(2);
</script>

<div class="page-grid games">
	<div class="lists">
		<h1 class="glow" aria-label="games" data-quiet><span class="gothic">games</span></h1>
		<section class="window">
			<h2 class="bar">ranked {games.rankedBy}</h2>
			<ol class="pane">
				{#each games.main as g, i}
					<li style="--size: {size(i)}">
						<button class="pick pixel" aria-pressed={picked === g.id} onclick={() => (picked = g.id)}>
							<span class="place">{i + 1}</span><span>{g.name}</span>
						</button>
					</li>
				{/each}
			</ol>
		</section>
		<section class="window">
			<h2 class="bar">also enjoyed</h2>
			<ul class="pane">
				{#each games.enjoyed as g}
					<li><button class="pick pixel" aria-pressed={picked === g.id} onclick={() => (picked = g.id)}>{g.name}</button></li>
				{/each}
			</ul>
		</section>
	</div>

	<div class="window words">
		<p class="bar">played on {all[place].platform}</p>
		<div class="stack pane">
			{#each all as g}
				<article class:on={picked === g.id}>
					<div class="gist">
						<h2 class="glow"><span class="gothic small">{g.name}</span></h2>
						{#if g.rating}<p class="pixel rating">{#if score(g.rating)}<b>{score(g.rating)}</b>{/if}{g.rating.slice(score(g.rating).length)}</p>{/if}
						<dl class="pixel">
							{#each Object.entries(g.facts) as [name, v]}<div><dt>{name}</dt><dd>{v}</dd></div>{/each}
						</dl>
					</div>
					<div class="said">
						{#if g.take}<p class="take">{g.take}</p>{:else}<Todo file="games.json" field="take" />{/if}
						<!-- the store description if there is one, else your own -->
						{#if g.steam?.about}
							<p class="about">{g.steam.about} <a class="store" href="https://store.steampowered.com/app/{g.steam.app}/" target="_blank" rel="noopener">from Steam</a></p>
						{:else}<p class="about">{g.about}</p>{/if}
						{#if g.links?.length}<p class="links">{#each g.links as l}<a class="link" href={l.url} target="_blank" rel="noopener">{l.name}</a>{/each}</p>{/if}
					</div>
				</article>
			{/each}
		</div>
	</div>
	<div class="captures">
		{#key picked}<Gallery id={picked} name={all[place].name} scene={scenes[place % scenes.length]} />{/key}
	</div>
</div>

<style>
	.games {
		grid-template: auto minmax(0, 1fr) / minmax(0, 1fr) minmax(0, 2.3fr);
		column-gap: 2em;
	}
	.lists {
		grid-row: 1 / -1;
		display: grid;
		align-content: space-between;
		gap: 1em;
	}
	ol .pick {
		display: flex;
		gap: 0.3em;
		font-size: calc(var(--size) * 0.62em);
		font-weight: 560;
		line-height: 1.15;
	}
	.place {
		flex: none;
		width: calc(2.2em / var(--size)); /* the same column for every size of name */
		color: var(--glare);
	}
	[aria-pressed='true'] .place {
		color: #fff;
	}
	ul {
		display: flex;
		flex-wrap: wrap;
		gap: 0.15em 1.3em;
	}
	ul .pick {
		font-size: 1.4em;
	}
	article {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 1.5fr);
		gap: 0.6em 2em;
		align-content: start;
	}
	.gist,
	.said {
		display: grid;
		gap: 0.6em;
		align-content: start;
	}
	article .gothic {
		font-size: 2.7em;
	}
	.rating {
		font-size: 1.3em;
		line-height: 1.2;
	}
	.rating b {
		font-size: 1.55em;
		color: var(--glare);
	}
	.about {
		color: var(--ash);
	}
	.store {
		text-decoration: underline;
	}
	.store:hover {
		color: var(--glare);
	}
	.take {
		font-size: 1.05em;
	}
	dl {
		display: flex;
		flex-wrap: wrap;
		gap: 0.3em 1.5em;
		font-size: 1.35em;
	}
	dt {
		font-size: 0.85em;
		color: var(--ash);
	}
	.captures {
		display: grid;
		min-height: 16em;
	}

	/* upright phones: title, captures and words, then both lists as short rows */
	@media (max-aspect-ratio: 9/10) {
		.games {
			grid-template: auto minmax(0, 1fr) auto auto auto / minmax(0, 1fr);
		}
		.lists {
			display: contents;
		}
		.captures {
			grid-row: 2;
			min-height: 13em;
		}
		.words {
			grid-row: 3;
		}
		article {
			grid-template-columns: minmax(0, 1fr);
			gap: 0.4em;
		}
		.gist,
		.said {
			gap: 0.4em;
		}
		/* the highlighted name in the list says it already */
		article h2 {
			display: none;
		}
		ol {
			display: flex;
			flex-wrap: wrap;
			gap: 0 1.1em;
		}
		ol .pick {
			font-size: 1.4em;
		}
		.place {
			width: auto;
		}
		ul {
			gap: 0 1.1em;
		}
		ul .pick {
			font-size: 1.25em;
			padding-block: 0.12em;
		}
	}
	@media (max-height: 480px) and (min-aspect-ratio: 9/10) {
		.games {
			column-gap: 1.2em;
		}
		.lists {
			gap: 0.5em;
		}
		.captures {
			min-height: 11em;
		}
		.gist,
		.said {
			gap: 0.3em;
		}
		article h2 {
			display: none;
		}
		ol .pick {
			font-size: calc(var(--size) * 0.6em);
		}
		ul .pick {
			font-size: 1.15em;
		}
	}
</style>
