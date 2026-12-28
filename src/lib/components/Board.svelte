<script>
	import { onMount } from 'svelte';
	import { createBoard } from '#lib/board.js';
	let { section, blue = false } = $props();

	let sharp;
	let soft;
	let cell = $state(7);

	onMount(() => {
		const board = createBoard([sharp, soft]);
		const still = matchMedia('(prefers-reduced-motion: reduce)');
		const draw = () => board.draw(still.matches ? 1e6 : performance.now(), blue);

		// drawn at once, so the board never lags behind a window being resized
		function onFitted() {
			board.layout(document.querySelector('.site'), section);
			cell = board.cell;
			draw();
		}
		addEventListener('fitted', onFitted);
		onFitted();
		// picking a piece can swap a picture for a scene without anything changing size
		const swaps = new MutationObserver(onFitted);
		swaps.observe(document.querySelector('main'), { subtree: true, childList: true, attributeFilter: ['data-scene'] });

		let frame;
		let last = 0;
		const tick = (now) => {
			frame = requestAnimationFrame(tick);
			if (now - last < 66 || document.hidden) return; // about 15 a second, like an old gif
			last = now;
			draw();
		};
		if (!still.matches) frame = requestAnimationFrame(tick);
		const onMove = (e) => e.pointerType === 'mouse' && board.point(e.clientX, e.clientY);
		addEventListener('pointermove', onMove);
		return () => {
			cancelAnimationFrame(frame);
			swaps.disconnect();
			removeEventListener('fitted', onFitted);
			removeEventListener('pointermove', onMove);
		};
	});
</script>

<div class="board" style="--cell: {cell}px" aria-hidden="true">
	<canvas bind:this={sharp}></canvas>
	<div class="gaps"></div>
	<canvas class="soft" bind:this={soft}></canvas>
</div>

<style>
	.board {
		position: fixed;
		inset: 0;
		overflow: hidden;
		pointer-events: none;
	}
	canvas {
		position: absolute;
		top: 0;
		left: 0;
		max-width: none;
		image-rendering: pixelated;
	}
	/* the dark lines between lamps */
	.gaps {
		position: absolute;
		inset: 0;
		background:
			repeating-linear-gradient(0deg, transparent 0 calc(var(--cell) - 2px), var(--black) 0 var(--cell)),
			repeating-linear-gradient(90deg, transparent 0 calc(var(--cell) - 2px), var(--black) 0 var(--cell));
		background-position: 0 0;
		background-size: var(--cell) var(--cell);
	}
	.soft {
		image-rendering: auto;
		filter: blur(calc(var(--cell) * 1.3));
		opacity: 0.5;
		mix-blend-mode: screen;
	}
</style>
