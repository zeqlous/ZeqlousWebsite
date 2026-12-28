<script>
	import music from '#lib/data/music.json';
	import { picturesFor } from '#lib/pieces.js';
	import { still, videoId } from '#lib/youtube.js';
	import Picture from '#lib/components/Picture.svelte';
	import Media from '#lib/components/Media.svelte';
	import Todo from '#lib/components/Todo.svelte';

	const discs = music.discs.map((d) => ({ ...d, tracks: d.tracks.filter((t) => t.title) })); // unfinished rows stay hidden
	let picked = $state(0);
	let song = $state(0); // whose reason is showing
	const list = $derived(discs[picked]);
	// a song's own cover if it has one, else the list's
	const track = $derived(list.tracks[song]);
	const cover = $derived(track?.id && picturesFor(track.id).length ? track.id : list.id);
	const video = $derived(cover === list.id && videoId(track?.url)); // else the still from its video
	const written = discs.map((d) => d.tracks.some((t) => t.why));
	const tastes = [
		['genres', music.genres],
		['artists', music.artists]
	];
</script>

<div class="page-grid music">
	<div class="head" data-quiet>
		<h1 class="glow" aria-label="music"><span class="gothic">music</span></h1>
		<ul>
			{#each discs as d, i}
				<li><button class="pick pixel" aria-pressed={picked === i} onclick={() => ((picked = i), (song = 0))}>{d.label}</button></li>
			{/each}
		</ul>
	</div>
	<div class="left">
		<div class="cover">
			{#if video}
				<Picture src={still(video)} fallback={still(video, 'mqdefault')} ratio={16 / 9} href={track.url} bar={track.title} alt="Listen to {track.title} on YouTube" />
			{:else}
				{#key cover}
					<Media id={cover} name={cover === list.id ? list.label : track.title} ratio={1} scene="bars" />
				{/key}
			{/if}
		</div>
		{#if music.taste || tastes.some(([, items]) => items.length)}
			<div class="window">
				<h2 class="bar">what I listen to</h2>
				<div class="pane taste">
					{#if music.taste}<p>{music.taste}</p>{/if}
					{#each tastes as [name, items]}
						{#if items.length}<p class="pixel"><span>{name}</span> {items.join(', ')}</p>{/if}
					{/each}
				</div>
			</div>
		{:else}
			<Todo file="music.json" field="taste, genres, artists" />
		{/if}
	</div>

	<div class="right">
		<div class="window">
			<p class="bar">{list.label}</p>
			<div class="stack">
				{#each discs as d, i}
					<div class="side" class:on={picked === i}>
						<ol aria-label={d.label}>
							{#each d.tracks as t, n}
								<li class="pixel">
									<span class="no">{n + 1}</span>
									<button class="pick" aria-pressed={picked === i && song === n} onclick={() => (song = n)}>{t.title}{#if t.by}, {t.by}{/if}</button>
									{#if t.url}<a class="listen" href={t.url} target="_blank" rel="noopener" aria-label="listen to {t.title}">listen</a>{/if}
								</li>
							{/each}
						</ol>
						{#if written[i]}
							<div class="stack whys" aria-live="polite">
								{#each d.tracks as t, n}<p class:on={picked === i && song === n}>{t.why}</p>{/each}
							</div>
						{/if}
					</div>
				{/each}
			</div>
		</div>
	</div>
</div>

<style>
	.music {
		grid-template: auto minmax(0, 1fr) / minmax(0, 1fr) minmax(0, 1.1fr);
		column-gap: 2em;
	}
	.head {
		grid-column: 1 / -1;
	}
	.left {
		min-height: 0;
		display: grid;
		grid-template-rows: minmax(12em, 1fr) auto;
		gap: 1.4em;
	}
	.cover {
		display: grid;
		min-height: 0;
	}
	.taste {
		display: grid;
		gap: 0.6em;
	}
	.taste .pixel {
		font-size: 1.4em;
	}
	.taste span,
	.no {
		color: var(--ash);
	}
	.taste span {
		margin-right: 0.4em;
	}
	.right {
		align-self: start;
	}
	.cover :global(.area) {
		align-items: start;
	}
	ul {
		display: flex;
		flex-wrap: wrap;
		gap: 0.2em 1.6em;
	}
	ul .pick {
		font-size: 1.75em;
	}
	.side {
		padding: 0.5em 1.2em 1.2em;
	}
	ol li {
		display: grid;
		grid-template-columns: 1.7em minmax(0, 1fr) auto;
		column-gap: 0.4em;
		align-items: baseline;
		justify-items: start;
		min-height: 1.6em;
		padding: 0.14em 0;
		font-size: 1.6em;
		border-bottom: 1px dotted rgb(243 243 239 / 0.4);
	}
	.whys {
		padding-top: 0.9em;
	}
	.listen {
		text-decoration: underline;
	}
	.listen:hover {
		color: var(--glare);
	}

	@media (max-aspect-ratio: 9/10) {
		.music {
			grid-template: auto minmax(0, 1fr) auto / minmax(0, 1fr);
		}
		.left {
			grid-template-rows: minmax(9em, 1fr) auto;
			gap: 0.9em;
		}
		ul .pick {
			font-size: 1.55em;
		}
		ol li {
			font-size: 1.45em;
		}
	}
	@media (max-height: 480px) and (min-aspect-ratio: 9/10) {
		.music {
			column-gap: 1.4em;
		}
		.left {
			grid-template-rows: minmax(7em, 1fr) auto;
			gap: 0.6em;
		}
		ul .pick {
			font-size: 1.35em;
		}
		ol li {
			font-size: 1.3em;
			min-height: 1.35em;
			padding: 0.05em 0;
		}
		.side {
			padding: 0.2em 1em 0.7em;
		}
		.whys {
			padding-top: 0.4em;
		}
	}
</style>
