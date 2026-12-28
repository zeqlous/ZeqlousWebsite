<script>
	import { onMount, tick, untrack } from 'svelte';
	import profile from '#lib/data/profile.json';
	import { fit } from '#lib/fit.js';
	import Board from '#lib/components/Board.svelte';
	import Me from '#lib/sections/Me.svelte';
	import Projects from '#lib/sections/Projects.svelte';
	import Games from '#lib/sections/Games.svelte';
	import Music from '#lib/sections/Music.svelte';
	import Hobbies from '#lib/sections/Hobbies.svelte';
	import Hall from '#lib/sections/Hall.svelte';

	const sections = [
		{ id: 'me', label: 'me', Section: Me },
		{ id: 'projects', label: 'projects', Section: Projects },
		{ id: 'games', label: 'games', Section: Games },
		{ id: 'music', label: 'music', Section: Music },
		{ id: 'hobbies', label: 'hobbies', Section: Hobbies },
		{ id: 'hall', label: 'hall of fame', Section: Hall }
	];

	const handle = profile.handle[0] + profile.handle.slice(1).toLowerCase(); // blackletter capitals are hard to read
	let current = $state(0);
	let blue = $state(false);
	const { Section } = $derived(sections[current]);

	const fromHash = () => Math.max(sections.findIndex((s) => s.id === location.hash.slice(1)), 0);
	const readHash = () => (current = fromHash());
	function go(i) {
		if (i >= 0 && i < sections.length) location.hash = sections[i].id;
	}

	// The bar sits under the username on the first page and along the top everywhere else.
	// When that changes, it slides from where it was.
	let bar = $state();
	let settled = false; // arriving straight on a page is not a move
	$effect.pre(() => {
		current;
		const from = untrack(() => bar)?.getBoundingClientRect().top;
		if (from === undefined || !settled || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		tick().then(() => {
			const by = from - bar.getBoundingClientRect().top;
			if (by) bar.animate([{ transform: `translateY(${by}px)` }, { transform: 'none' }], { duration: 320, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)' });
		});
	});

	// Easter egg: the Konami code turns the stars blue
	const KONAMI = 'ArrowUp,ArrowUp,ArrowDown,ArrowDown,ArrowLeft,ArrowRight,ArrowLeft,ArrowRight,b,a';
	let keys = [];
	function onKey(e) {
		keys = [...keys, e.key].slice(-10);
		if (keys.join() === KONAMI) blue = !blue;
		if (e.ctrlKey || e.altKey || e.metaKey) return;
		if (e.key === 'ArrowRight') go(current + 1);
		if (e.key === 'ArrowLeft') go(current - 1);
	}

	onMount(() => {
		readHash();
		tick().then(() => (settled = true));
	});
</script>

<svelte:window onkeydown={onKey} onhashchange={readHash} />

<Board section={sections[current].id} {blue} />

<div class="site">
	<header>
		{#if current === 0}
			<h1 class="glow" aria-label={profile.handle} data-quiet><span class="gothic">{handle}</span></h1>
		{/if}
		<nav class="pixel" aria-label="Sections" bind:this={bar}>
			{#each sections as s, i}
				<a href="#{s.id}" aria-current={current === i ? 'page' : undefined}>{s.label}</a>
			{/each}
		</nav>
	</header>
	<main aria-label={sections[current].label}>
		{#key current}
			<div class="page"><div class="fit" {@attach fit}><Section /></div></div>
		{/key}
	</main>
</div>

<style>
	.site {
		position: fixed;
		inset: 0;
		display: grid;
		grid-template-rows: auto minmax(0, 1fr);
	}
	main {
		position: relative;
		min-width: 0;
		min-height: 0;
	}
	.page {
		position: absolute;
		inset: 0;
		animation: arrive 0.25s ease-out both;
	}
	@keyframes arrive {
		from {
			opacity: 0;
		}
	}

	h1 {
		width: fit-content;
		padding: clamp(0.8rem, 2.6dvh, 2.4rem) clamp(1rem, 2.6vw, 4rem) clamp(0.4rem, 1.4dvh, 1.4rem);
	}
	h1 .gothic {
		font-size: min(15.5vw, 24dvh);
	}
	nav {
		position: relative;
		z-index: 1;
		display: grid;
		grid-template-columns: repeat(6, minmax(0, 1fr));
		background: var(--black);
		border-block: 1px solid var(--lit);
	}
	header:not(:has(h1)) nav {
		border-top-color: transparent;
	}
	nav a {
		display: flex;
		align-items: center;
		justify-content: center;
		min-height: clamp(2.4rem, 6dvh, 4.5rem);
		padding: 0 0.3em 0.1em;
		font-size: clamp(1.25rem, min(1.8vw, 3.4dvh), 2.4rem);
		text-align: center;
		outline-offset: -5px;
	}
	nav a + a {
		border-left: 1px dotted rgb(243 243 239 / 0.45);
	}
	nav a:hover {
		color: var(--glare);
	}
	nav a[aria-current] {
		color: #fff;
		font-weight: 700;
		/* the same lamps as the board, all lit red */
		background:
			repeating-linear-gradient(0deg, transparent 0 5px, rgb(5 5 6 / 0.45) 5px 7px),
			repeating-linear-gradient(90deg, transparent 0 5px, rgb(5 5 6 / 0.45) 5px 7px),
			var(--red);
	}

	@media (max-aspect-ratio: 9/10) {
		h1 .gothic {
			font-size: min(27vw, 20dvh);
		}
		nav {
			grid-template-columns: 0.6fr 1fr 0.9fr 0.85fr 1fr 0.9fr;
		}
		nav a {
			min-height: clamp(2.75rem, 6dvh, 4.5rem);
			padding: 0 0.1em 0.1em;
			font-size: clamp(1.05rem, min(4.5vw, 2.5dvh), 1.9rem);
			line-height: 0.9;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.page {
			animation: none;
		}
	}
</style>
