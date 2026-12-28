<script>
	import profile from '#lib/data/profile.json';
	import games from '#lib/data/games.json';
	import music from '#lib/data/music.json';
	import Media from '#lib/components/Media.svelte';

	const { major, ...others } = profile.facts;
	const top = profile.topGames.map((id) => games.main.find((g) => g.id === id)).filter(Boolean);
	let copied = $state('');
	async function copy(text) {
		try {
			await navigator.clipboard.writeText(text);
			copied = 'copied';
		} catch {
			copied = 'could not copy';
		}
		setTimeout(() => (copied = ''), 2000);
	}
</script>

<div class="me">
	<div class="window words">
		<p class="bar">about me</p>
		<div class="pane">
			{#each profile.me as line}<p>{line}</p>{/each}
			<dl class="pixel">
				{#if major}<div><dt>major</dt><dd>{major}</dd></div>{/if}
				<div>
					<dt>top games</dt>
					<dd>
						<ol>
							{#each top as g}<li><span>{g.name}</span><span class="hours">{g.facts.hours.replace('about ', '~')} hours</span></li>{/each}
						</ol>
					</dd>
				</div>
				<div><dt>music</dt><dd>{music.genres.join(', ')}</dd></div>
				{#each Object.entries(others) as [name, v]}<div><dt>{name}</dt><dd>{v}</dd></div>{/each}
			</dl>
			<p class="speaks">speaks {profile.languages.map((l) => `${l.name} (${l.level})`).join(', ')}</p>
			<ul class="links">
				{#each profile.socials as s}
					<li>
						{#if s.url?.startsWith('mailto:')}<a class="link" href={s.url}>{s.name}</a>
						{:else if s.url}<a class="link" href={s.url} target="_blank" rel="noopener">{s.name}</a>
						{:else}<button class="link" onclick={() => copy(s.handle)}><span aria-live="polite">{copied || `${s.name} ${s.handle}`}</span></button>{/if}
					</li>
				{/each}
			</ul>
		</div>
	</div>
	<div class="portrait">
		<div class="halo" data-halo></div>
		<!-- a star until there is a picture called `me` in src/lib/pieces -->
		<Media id="me" name="portrait" ratio={1} scene="tunnel" />
	</div>
</div>

<style>
	.me {
		min-height: 100%;
		display: grid;
		grid-template: minmax(0, 1fr) / minmax(0, 1.35fr) minmax(0, 1fr);
		gap: 3em;
		padding: 1.8em 2.4em 2em;
	}
	.words {
		align-self: center;
	}
	.pane {
		display: grid;
		gap: 0.8em;
		font-size: 1.08em;
	}
	dl {
		display: grid;
		gap: 0.3em;
		font-size: 1.45em;
	}
	dl div {
		display: grid;
		grid-template-columns: 6em minmax(0, 1fr);
		align-items: baseline;
	}
	dt {
		color: var(--glare);
	}
	ol {
		display: grid;
		grid-template-columns: auto auto;
		justify-content: start;
		gap: 0 1.2em;
	}
	ol li {
		display: contents;
	}
	.hours,
	.speaks {
		color: var(--ash);
	}
	.hours {
		white-space: nowrap;
	}
	.speaks {
		font-size: 0.85em;
	}
	.portrait {
		display: grid;
		grid-template-rows: 3em minmax(12em, 1fr);
		gap: 1em;
	}
	/* the halo sits right above the picture, whatever size that ends up */
	.portrait :global(.area) {
		align-items: start;
	}
	.halo {
		justify-self: center;
		width: 13em;
		max-width: 60%;
	}

	@media (max-aspect-ratio: 9/10) {
		.me {
			grid-template: minmax(0, 1fr) auto / minmax(0, 1fr);
			gap: 0.9em;
			padding: 0.9em 1em 1.1em;
		}
		.portrait {
			grid-row: 1;
			grid-template-rows: 1.8em minmax(13em, 1fr);
			gap: 0.7em;
		}
		.halo {
			width: 8.5em;
		}
		.pane {
			gap: 0.6em;
			font-size: 1em;
		}
		dl {
			font-size: 1.35em;
		}
		dl div {
			grid-template-columns: 4.6em minmax(0, 1fr);
		}
		ol {
			gap: 0 0.8em;
		}
	}
	@media (max-height: 480px) and (min-aspect-ratio: 9/10) {
		.me {
			gap: 1.6em;
			padding: 0.7em 1.4em;
		}
		.portrait {
			grid-template-rows: 1.6em minmax(8em, 1fr);
			gap: 0.6em;
		}
		.halo {
			width: 8em;
		}
		.pane {
			gap: 0.4em;
			font-size: 1em;
		}
		dl {
			font-size: 1.3em;
			gap: 0.1em;
		}
	}
</style>
