<script>
	import profile from '#lib/data/profile.json';
	import { still, videoId } from '#lib/youtube.js';
	import Picture from '#lib/components/Picture.svelte';
	import Todo from '#lib/components/Todo.svelte';

	const videos = profile.videos.map((v) => ({ ...v, id: videoId(v.url) })).filter((v) => v.id);
	let picked = $state(0);
	const video = $derived(videos[picked]);
</script>

<div class="page-grid hobbies" class:watching={video}>
	<h1 class="glow" aria-label="hobbies" data-quiet><span class="gothic">hobbies</span></h1>

	<section class="editing">
		<div class="window">
			<h2 class="bar">video editing</h2>
			<div class="pane">
				<p>{profile.editing}</p>
				{#if !video}<Todo file="profile.json" field="videos" />{/if}
			</div>
		</div>
		{#if video}
			{#key video.id}
				<a class="screen" href={video.url} target="_blank" rel="noopener" aria-label="Watch {video.title} on YouTube">
					<Picture src={still(video.id)} fallback={still(video.id, 'mqdefault')} ratio={16 / 9} bar={video.title} />
				</a>
			{/key}
			<div class="window pane">
				{#if videos.length > 1}
					<ul>
						{#each videos as v, i}
							<li><button class="pick pixel" aria-pressed={picked === i} onclick={() => (picked = i)}>{v.title}</button></li>
						{/each}
					</ul>
				{/if}
				<div class="stack">
					{#each videos as v, i}
						<div class="about" class:on={picked === i}>
							{#if v.about}<p>{v.about}</p>{/if}
							<p><a class="link" href={v.url} target="_blank" rel="noopener">watch on YouTube</a></p>
						</div>
					{/each}
				</div>
			</div>
		{:else}
			<div class="room" data-scene="void"></div>
		{/if}
	</section>

	<div class="rest">
		<section class="window">
			<h2 class="bar">swimming</h2>
			<div class="pane">
				{#each profile.swimming as line}<p>{line}</p>{/each}
				<dl class="pixel times">
					{#each Object.entries(profile.swimTimes) as [race, time]}<div><dt>{race}</dt><dd>{time}</dd></div>{/each}
				</dl>
			</div>
		</section>
		<section class="window">
			<h2 class="bar">other sports, all through K-12</h2>
			<p class="pane pixel sports">{profile.otherSports.join(', ')}</p>
		</section>
	</div>
</div>

<style>
	.hobbies {
		grid-template: auto minmax(0, 1fr) / minmax(0, 1fr) minmax(0, 1.35fr);
		column-gap: 2em;
	}
	.watching {
		grid-template-columns: minmax(0, 1.35fr) minmax(0, 1fr);
	}
	h1 {
		grid-column: 1 / -1;
		width: fit-content;
	}
	.editing {
		min-height: 0;
		display: grid;
		grid-template-rows: auto minmax(10em, 1fr);
		gap: 1em;
	}
	.watching .editing {
		grid-template-rows: auto minmax(12em, 1fr) auto;
	}
	.screen {
		display: grid;
		min-height: 0;
	}
	.screen:hover {
		outline: 2px solid var(--glare);
		outline-offset: 0.3em;
	}
	ul {
		display: flex;
		flex-wrap: wrap;
		gap: 0.1em 1.4em;
		margin-bottom: 0.5em;
	}
	ul .pick {
		font-size: 1.45em;
	}
	.about {
		display: grid;
		gap: 0.4em;
	}
	.rest {
		display: grid;
		align-content: start;
		gap: 1.4em;
	}
	section p + p {
		margin-top: 0.5em;
	}
	.sports {
		font-size: 1.7em;
		padding: 0.6em 0.7em 0.8em;
	}
	dl {
		display: flex;
		flex-wrap: wrap;
		gap: 0.3em 2em;
		font-size: 1.5em;
	}
	dt {
		font-weight: 650;
	}
	dd {
		color: var(--ash);
	}
	.times {
		margin-top: 0.4em;
	}

	@media (max-aspect-ratio: 9/10) {
		.hobbies {
			grid-template: auto minmax(0, 1fr) auto / minmax(0, 1fr);
		}
		.watching .editing {
			gap: 0.6em;
			grid-template-rows: auto minmax(10em, 1fr) auto;
		}
		.sports {
			font-size: 1.55em;
		}
		.watching .rest {
			gap: 0.9em;
		}
		dl {
			font-size: 1.3em;
			gap: 0.3em 1.4em;
		}
	}
	@media (max-height: 480px) and (min-aspect-ratio: 9/10) {
		.hobbies {
			column-gap: 1.4em;
		}
		.rest {
			gap: 0.7em;
		}
		.watching .editing {
			gap: 0.5em;
			grid-template-rows: auto minmax(7em, 1fr) auto;
		}
		.sports {
			font-size: 1.4em;
		}
		dl {
			font-size: 1.25em;
		}
	}
</style>
