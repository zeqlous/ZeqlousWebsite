<script>
	import { picturesFor } from '#lib/pieces.js';
	import Picture from './Picture.svelte';
	// Every capture for one id at once: a large one, and the rest as a sheet of small ones to
	// choose from. With nothing there yet, a scene plays.
	let { id, name, scene } = $props();
	const files = $derived(picturesFor(id));
	let shown = $state(0);
	const file = $derived(files[shown]);
	const sheets = $derived(files.length > 1 ? Math.ceil(files.length / 5) : 0); // five to a line
</script>

{#if file}
	<div class="room">
		<div class="gallery" class:alone={!sheets} style="--sheets: {sheets}">
			<Picture src={file.url} bar={file.caption || name} ratio={16 / 9} alt={file.caption ? `${name}: ${file.caption}` : name} href={file.url} />
			{#if sheets}
				<ul>
					{#each files as f, i}
						<li>
							<button aria-label={f.caption || `picture ${i + 1}`} title={f.caption} aria-pressed={shown === i} onclick={() => (shown = i)}><img src={f.url} alt="" /></button>
						</li>
					{/each}
				</ul>
			{/if}
		</div>
	</div>
{:else}
	<div class="scene" data-scene={scene}></div>
{/if}

<style>
	.scene,
	.room {
		min-width: 0;
		min-height: 0;
	}
	.room {
		container-type: size;
	}
	/* --big is the width of the large one, as wide as leaves room for the sheet beside it */
	.gallery {
		--gap: 0.5em;
		--bar: 1.9em;
		--big: min((100cqh - var(--bar) - 2px) * 16 / 9, (100cqw - var(--sheets) * (var(--gap) + 0.7em)) / (1 + var(--sheets) / 5));
		--tall: calc(var(--big) * 9 / 16 + var(--bar) + 2px);
		display: grid;
		grid-template: var(--tall) / var(--big) auto;
		gap: var(--gap);
	}
	ul {
		display: grid;
		grid-auto-flow: column;
		grid-template-rows: repeat(5, calc((var(--tall) - 4 * var(--gap)) / 5));
		grid-auto-columns: calc((var(--tall) - 4 * var(--gap)) / 5 * 16 / 9);
		gap: var(--gap);
	}
	button {
		display: block;
		width: 100%;
		height: 100%;
		background: var(--black);
		border: 1px solid var(--ash);
	}
	img {
		width: 100%;
		height: 100%;
		object-fit: contain;
		opacity: 0.6;
	}
	button:hover img,
	button[aria-pressed='true'] img {
		opacity: 1;
	}
	button:hover {
		border-color: var(--lit);
	}
	button[aria-pressed='true'] {
		border-color: var(--glare);
		outline: 1px solid var(--glare);
	}
	button:focus-visible {
		outline: 2px solid #fff;
		outline-offset: 2px;
	}

	/* the sheet goes underneath */
	@media (max-aspect-ratio: 9/10) {
		.gallery {
			--big: min(100cqw, (100cqh - var(--bar) - 2px - var(--sheets) * var(--gap)) * 16 / 9 / (1 + var(--sheets) / 5));
			grid-template: var(--tall) auto / var(--big);
			justify-content: center;
		}
		ul {
			grid-auto-flow: row;
			grid-template: none / repeat(5, minmax(0, 1fr));
			grid-auto-rows: auto;
		}
		button {
			aspect-ratio: 16 / 9;
			height: auto;
		}
	}
</style>
