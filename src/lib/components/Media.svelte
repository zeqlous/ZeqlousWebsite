<script>
	import { picturesFor } from '#lib/pieces.js';
	import Picture from './Picture.svelte';
	// Everything in src/lib/pieces for one id, one at a time. With nothing there yet, a scene plays.
	// `live` is a picture kept somewhere else; the file here stands in if it can't be reached.
	let { id, name, bar = '', href = '', scene, ratio = 16 / 9, live = '', crop } = $props();
	const files = $derived(picturesFor(id));
	let shown = $state(0);
	const file = $derived(files[shown]);
	const turn = (by) => (shown = (shown + by + files.length) % files.length);
</script>

{#snippet pager()}
	<div class="pager">
		<button aria-label="previous picture" onclick={() => turn(-1)}>&lt;</button>
		<span aria-live="polite">{shown + 1}/{files.length}</span>
		<button aria-label="next picture" onclick={() => turn(1)}>&gt;</button>
	</div>
{/snippet}

{#if file}
	<Picture src={live || file.url} fallback={live && file.url} {crop} bar={file.caption || bar} {ratio} alt={file.caption ? `${name}: ${file.caption}` : name} href={href || file.url} children={files.length > 1 ? pager : undefined} />
{:else}
	<div class="scene" data-scene={scene}></div>
{/if}

<style>
	.scene {
		min-height: 0;
	}
	.pager {
		display: flex;
		flex: none;
		align-items: center;
		margin-left: auto;
	}
	.pager span {
		min-width: 2.6em;
		text-align: center;
	}
	.pager button {
		padding: 0 0.7em;
		line-height: 1.2;
		font-weight: 700;
	}
	.pager button:hover {
		color: #fff;
		background: var(--red);
	}
</style>
