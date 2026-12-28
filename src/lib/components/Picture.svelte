<script>
	import { isClip } from '#lib/pieces.js';
	// A picture or clip that is always shown whole: it grows or shrinks to the room it is given
	// and is never cropped or stretched. Pictures fade in once they have loaded.
	let { src, fallback = '', alt = '', bar = '', href = '', ratio: guess = 1.5, children } = $props();

	let img = $state();
	let size = $state(null);
	let failed = $state(false);
	const clip = $derived(isClip(src));
	const ratio = $derived(size ? size.w / size.h : guess);

	function loaded() {
		if (!img) return; // the visitor has already moved on
		// YouTube answers with a 120px grey card when it has no large thumbnail
		if (fallback && !failed && img.naturalWidth <= 120) return (failed = true);
		size = { w: img.naturalWidth, h: img.naturalHeight };
	}
	$effect.pre(() => {
		src;
		failed = false;
	});
	// already loaded before the page woke up
	$effect(() => {
		if (img?.complete && img.naturalWidth && !size) loaded();
	});
</script>

<div class="area">
	<!-- never blown up past twice its real size -->
	<div class="frame window" class:barred={bar || children} style="--ratio: {ratio}; --most: {size ? size.w * 2 : 4000}px">
		{#if bar || children}<div class="bar">{#if bar}<span>{bar}</span>{/if}{@render children?.()}</div>{/if}
		<div class="glass">
			{#if clip}
				<!-- svelte-ignore a11y_media_has_caption -->
				<video {src} controls muted loop playsinline preload="metadata" aria-label={alt} onloadedmetadata={(e) => (size = { w: e.target.videoWidth, h: e.target.videoHeight })}></video>
			{:else}
				{#snippet picture()}<img bind:this={img} class:ready={size || failed} src={failed && fallback ? fallback : src} {alt} onload={loaded} onerror={() => (failed = true)} />{/snippet}
				{#if href}<a {href} target="_blank" rel="noopener">{@render picture()}</a>{:else}{@render picture()}{/if}
			{/if}
		</div>
	</div>
</div>

<style>
	.area {
		container-type: size;
		min-width: 0;
		min-height: 0;
		display: grid;
		place-items: center;
	}
	.frame {
		--bar: 0em;
		width: min(100cqw, (100cqh - var(--bar) - 2px) * var(--ratio), var(--most));
		box-shadow: 0 0 1.6em rgb(255 255 255 / 0.28);
	}
	.barred {
		--bar: 1.9em;
	}
	.bar {
		display: flex;
		justify-content: space-between;
		gap: 0.8em;
		height: 1.52em; /* 1.9em of the frame: the bar's own text is 1.25em */
	}
	.bar > span {
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}
	.glass {
		position: relative;
		aspect-ratio: var(--ratio);
	}
	img,
	video {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
	}
	img {
		opacity: 0;
		transition: opacity 0.25s;
	}
	img.ready {
		opacity: 1;
	}
	@media (prefers-reduced-motion: reduce) {
		img {
			transition: none;
		}
	}
</style>
