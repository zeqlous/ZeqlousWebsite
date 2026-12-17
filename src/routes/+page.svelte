<script>
	import { onMount } from 'svelte';
	import Ocean from '#lib/components/Ocean.svelte';
	import OceanAudio from '#lib/components/OceanAudio.svelte';
	import { scramble } from '#lib/scramble.js';
	import profile from '#lib/data/profile.json';
	import games from '#lib/data/games.json';
	import achievements from '#lib/data/achievements.json';

	// Each section sits at a "depth". The gauge on the right is the hub.
	const sections = [
		{ id: 'surface', label: 'Surface', depth: 0 },
		{ id: 'dev', label: 'Dev', depth: 40 },
		{ id: 'games', label: 'Games', depth: 200 },
		{ id: 'hall', label: 'Hall of Fame', depth: 450 },
		{ id: 'swim', label: 'Swim', depth: 700 },
		{ id: 'langs', label: 'Languages', depth: 900 },
		{ id: 'contact', label: 'The Deep', depth: 1200 }
	];

	let depth = $state(0); // 0..1 scroll fraction
	const meters = $derived(Math.round(depth * 1200));
	let current = $state('surface');

	const featured = games.filter((g) => g.featured).sort((a, b) => b.hours - a.hours);
	const others = games.filter((g) => !g.featured);
	const maxHours = Math.max(...featured.map((g) => g.hours));
	const totalHours = featured.reduce((s, g) => s + g.hours, 0);
	let openGame = $state(null);

	let lang = $state(profile.languages[0]);

	// Easter egg: the Konami code
	const KONAMI = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
	let keys = [];
	let toast = $state('');
	function onKey(e) {
		keys = [...keys, e.key].slice(-KONAMI.length);
		if (keys.join() === KONAMI.join()) {
			toast = 'Achievement unlocked: You know the code.';
			setTimeout(() => (toast = ''), 4000);
		}
	}

	onMount(() => {
		const onScroll = () => {
			const max = document.documentElement.scrollHeight - innerHeight;
			depth = max > 0 ? scrollY / max : 0;
		};
		onScroll();
		addEventListener('scroll', onScroll, { passive: true });

		const io = new IntersectionObserver(
			(entries) => entries.forEach((e) => e.isIntersecting && (current = e.target.id)),
			{ rootMargin: '-45% 0px -45% 0px' }
		);
		sections.forEach((s) => io.observe(document.getElementById(s.id)));
		return () => {
			removeEventListener('scroll', onScroll);
			io.disconnect();
		};
	});
</script>

<svelte:window onkeydown={onKey} />

<Ocean />

<!-- HUD: depth readout + section gauge (the hub) -->
<div class="fixed top-4 left-4 z-20 flex items-center gap-3 font-mono text-sm text-sea">
	<span class="panel px-3 py-1">DEPTH {meters}m</span>
	<OceanAudio {depth} />
</div>

<nav aria-label="Sections" class="fixed top-1/2 right-4 z-20 hidden -translate-y-1/2 md:block">
	<ol class="panel flex flex-col gap-1 p-2 font-mono text-xs">
		{#each sections as s}
			<li>
				<a
					href="#{s.id}"
					onclick={(e) => e.stopPropagation()}
					class="flex justify-between gap-4 rounded px-2 py-1 transition-colors {current === s.id
						? 'bg-sea/15 text-glow'
						: 'text-slate-400 hover:text-sea'}"
				>
					<span>{s.label}</span><span class="opacity-60">{s.depth}m</span>
				</a>
			</li>
		{/each}
	</ol>
</nav>

<main class="relative mx-auto max-w-4xl px-5 md:pr-48">
	<!-- SURFACE -->
	<section id="surface" class="flex min-h-[62vh] flex-col items-center justify-center text-center">
		<h1 class="font-mono text-6xl font-black tracking-tight text-white drop-shadow-[0_0_20px_rgba(125,211,252,0.5)] md:text-8xl" use:scramble>
			{profile.handle}
		</h1>
		<p class="mt-3 text-slate-300">{profile.name} · {profile.role}</p>
		<p class="mt-1 font-mono text-xs tracking-[0.4em] text-sea uppercase">{profile.tagline}</p>
	</section>
	<p class="pb-[30vh] text-center font-mono text-xs text-slate-400 motion-safe:animate-bounce">▼ scroll to dive ▼</p>

	<!-- DEV -->
	<section id="dev" class="flex min-h-screen flex-col justify-center gap-6 py-24">
		<h2 class="font-mono text-3xl text-glow" use:scramble>// dev</h2>
		<div class="panel space-y-2 p-5">
			{#each profile.about as line}<p>{line}</p>{/each}
			<p class="pt-2 font-semibold text-glow">▶ {profile.lookingFor}</p>
		</div>
		<div class="grid gap-4 sm:grid-cols-2">
			{#each profile.projects as p}
				<article class="panel flex flex-col gap-2 p-5 transition-transform hover:-translate-y-1">
					<h3 class="font-mono text-lg text-white">{p.name}</h3>
					<p class="text-sm text-slate-300">{p.blurb}</p>
					<p class="font-mono text-xs text-sea">{p.tags.join(' · ')}</p>
					<div class="mt-auto flex gap-4 text-sm">
						{#if p.repo}<a class="text-glow underline" href={p.repo}>code</a>{/if}
						{#if p.demo}<a class="text-glow underline" href={p.demo}>live demo</a>{/if}
					</div>
				</article>
			{/each}
		</div>
		<div class="panel grid gap-3 p-5 text-sm sm:grid-cols-3">
			{#each Object.entries(profile.skills) as [group, list]}
				<div>
					<h3 class="mb-1 font-mono text-xs text-sea uppercase">{group}</h3>
					<p class="text-slate-300">{list.join(', ')}</p>
				</div>
			{/each}
		</div>
	</section>

	<!-- GAMES -->
	<section id="games" class="flex min-h-screen flex-col justify-center gap-6 py-24">
		<h2 class="font-mono text-3xl text-glow" use:scramble>// games</h2>
		<p class="text-slate-300">
			~{totalHours.toLocaleString()} hours across just the big ones. Click a game for my take.
		</p>
		<div class="flex flex-col gap-3">
			{#each featured as g}
				<button
					onclick={(e) => {
						e.stopPropagation();
						openGame = openGame === g.name ? null : g.name;
					}}
					class="panel p-4 text-left transition-colors hover:border-sea/50"
					aria-expanded={openGame === g.name}
				>
					<div class="flex flex-wrap items-baseline justify-between gap-2">
						<span class="font-mono text-white">{g.name}</span>
						<span class="font-mono text-xs text-sea">
							{g.hours.toLocaleString()}h · {g.platform}{g.rank ? ` · ${g.rank}` : ''}
						</span>
					</div>
					<div class="mt-2 h-1.5 overflow-hidden rounded bg-white/5">
						<div class="h-full rounded bg-gradient-to-r from-sea to-glow" style="width: {(g.hours / maxHours) * 100}%"></div>
					</div>
					{#if openGame === g.name}
						<p class="mt-3 text-sm text-slate-300">
							{g.note ? `${g.note}. ` : ''}{g.take || 'Thoughts incoming…'}
						</p>
					{/if}
				</button>
			{/each}
		</div>
		<div class="flex flex-wrap gap-2">
			{#each others as g}
				<span class="panel px-3 py-1 font-mono text-xs text-slate-300" title={g.note ?? g.rank ?? ''}>{g.name}</span>
			{/each}
		</div>
	</section>

	<!-- HALL OF FAME -->
	<section id="hall" class="flex min-h-screen flex-col justify-center gap-6 py-24">
		<h2 class="font-mono text-3xl text-glow" use:scramble>// hall of fame</h2>
		<div class="grid gap-4 sm:grid-cols-2">
			{#each achievements as a}
				<article class="panel group p-5 transition-shadow hover:shadow-[0_0_30px_rgba(94,234,212,0.25)]">
					<p class="font-mono text-xs text-glow">🏆 ACHIEVEMENT UNLOCKED</p>
					<h3 class="mt-1 text-lg font-semibold text-white">{a.title}</h3>
					<p class="font-mono text-xs text-sea">{a.game}{a.date ? ` · ${a.date}` : ''}</p>
					<p class="mt-2 text-sm text-slate-300">{a.story}</p>
					{#if a.proof}<a class="mt-2 inline-block text-sm text-glow underline" href={a.proof}>proof</a>{/if}
				</article>
			{/each}
		</div>
	</section>

	<!-- SWIM -->
	<section id="swim" class="flex min-h-screen flex-col justify-center gap-6 py-24">
		<h2 class="font-mono text-3xl text-glow" use:scramble>// swim</h2>
		<ol class="panel relative space-y-4 border-l-2 border-sea/30 p-5 pl-8">
			{#each profile.athletics as a}
				<li>
					<span class="font-mono text-white">{a.sport}</span>
					{#if a.note}<span class="text-sm text-slate-400"> · {a.note}</span>{/if}
				</li>
			{/each}
		</ol>
	</section>

	<!-- LANGUAGES -->
	<section id="langs" class="flex min-h-screen flex-col justify-center gap-6 py-24">
		<h2 class="font-mono text-3xl text-glow" use:scramble>// languages</h2>
		<div class="flex gap-2">
			{#each profile.languages as l}
				<button
					class="hud-btn"
					aria-pressed={lang.code === l.code}
					onclick={(e) => {
						e.stopPropagation();
						lang = l;
					}}>{l.code}</button
				>
			{/each}
		</div>
		<div class="panel p-5">
			<p class="font-mono text-sm text-sea">{lang.name} · {lang.level}</p>
			<p class="mt-2 text-lg text-white" use:scramble={lang.blurb}></p>
		</div>
	</section>

	<!-- CONTACT -->
	<section id="contact" class="flex min-h-screen flex-col items-center justify-center gap-6 py-24 text-center">
		<h2 class="font-mono text-3xl text-glow" use:scramble>// you reached the bottom</h2>
		<p class="text-slate-300">Say hi, or send an internship my way.</p>
		<div class="flex flex-wrap justify-center gap-3">
			<a class="hud-btn" href="mailto:{profile.links.email}">email</a>
			<a class="hud-btn" href={profile.links.github}>github</a>
			<a class="hud-btn" href={profile.links.linkedin}>linkedin</a>
		</div>
		<a href="#surface" class="mt-8 font-mono text-xs text-slate-500 hover:text-sea">▲ resurface</a>
	</section>
</main>

{#if toast}
	<div role="status" class="panel fixed bottom-6 left-1/2 z-30 -translate-x-1/2 px-5 py-3 font-mono text-sm text-glow">
		🏆 {toast}
	</div>
{/if}
