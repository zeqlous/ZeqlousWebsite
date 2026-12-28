<script>
	import { pictures } from '#lib/pieces.js';
	// An achievement earned several times over: every picture at once, one window per season.
	let { name, groups } = $props();
	const seasons = groups.map((g) => ({ ...g, files: pictures(g.files) }));
</script>

<div class="room">
	<ul>
		{#each seasons as s}
			<li class="window">
				<p class="bar">{#if s.mark}<b>#{s.mark}</b>{/if}{s.title}</p>
				<div class="shots" class:four={s.files.length > 1}>
					{#each s.files as f}
						<a href={f.url} target="_blank" rel="noopener" title={f.caption}><img src={f.url} alt="{name}: {f.caption}" /></a>
					{/each}
				</div>
			</li>
		{/each}
	</ul>
</div>

<style>
	.room {
		container-type: size;
		display: grid;
		place-items: start center;
		min-width: 0;
		min-height: 0;
	}
	/* two by two, each window holding a 16:9 screen */
	ul {
		--gap: 1em;
		--bar: 1.9em;
		--wide: min((100cqw - var(--gap)) / 2, ((100cqh - var(--gap)) / 2 - var(--bar) - 2px) * 16 / 9);
		display: grid;
		grid-template-columns: repeat(2, var(--wide));
		gap: var(--gap);
	}
	.bar {
		height: 1.52em;
	}
	.bar b {
		margin-right: 0.6em;
		color: var(--red);
		font-weight: 800;
	}
	.shots {
		display: grid;
		aspect-ratio: 16 / 9;
	}
	.four {
		grid-template: repeat(2, minmax(0, 1fr)) / repeat(2, minmax(0, 1fr));
		gap: 1px;
		background: var(--lit);
	}
	a {
		position: relative;
		background: var(--black);
		outline-offset: -3px;
	}
	img {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: contain;
	}
	a:hover {
		z-index: 1;
		outline: 3px solid var(--glare);
	}
</style>
