<script>
	import profile from '#lib/data/profile.json';
	import Media from '#lib/components/Media.svelte';
	import Todo from '#lib/components/Todo.svelte';

	const projects = profile.projects;
	let picked = $state(0);
	const project = $derived(projects[picked]);
	const address = $derived((project.demo ?? project.repo ?? '').replace(/^https?:\/\//, ''));
</script>

<div class="page-grid projects">
	<div class="head" data-quiet>
		<h1 class="glow" aria-label="projects"><span class="gothic">projects</span></h1>
		<ul>
			{#each projects as p, i}
				<li><button class="pick pixel" aria-pressed={picked === i} onclick={() => (picked = i)}>{p.name}</button></li>
			{/each}
		</ul>
	</div>
	<div class="main">
		{#key project.id}
			<Media id={project.id} name={project.name} bar={address} href={project.demo ?? project.repo} live={project.preview} crop={project.crop} scene="tunnel" />
		{/key}
	</div>
	<div class="window words">
		<p class="bar">{project.stack.join(', ')}</p>
		<div class="stack pane">
			{#each projects as p, i}
				<article class:on={picked === i}>
					<h2 class="pixel">{p.name}</h2>
					<p>{p.blurb}</p>
					{#if p.purpose}<p>{p.purpose}</p>{:else}<Todo file="profile.json" field="purpose" />{/if}
					{#if p.demo || p.repo}
						<p class="links">
							{#if p.demo}<a class="link" href={p.demo} target="_blank" rel="noopener">live demo</a>{/if}
							{#if p.repo}<a class="link" href={p.repo} target="_blank" rel="noopener">code</a>{/if}
						</p>
					{/if}
				</article>
			{/each}
		</div>
	</div>
</div>

<style>
	.projects {
		grid-template: auto minmax(0, 1fr) / minmax(0, 1.8fr) minmax(0, 1fr);
		column-gap: 2em;
	}
	.head {
		grid-column: 1 / -1;
	}
	ul {
		display: flex;
		flex-wrap: wrap;
		gap: 0.2em 1.6em;
	}
	.pick {
		font-size: 1.75em;
	}
	.main {
		display: grid;
		min-height: 14em;
	}
	/* everything lines up along the top */
	.main :global(.area) {
		align-items: start;
	}
	.words {
		align-self: start;
	}
	article {
		display: grid;
		gap: 0.8em;
		align-content: start;
	}
	h2.pixel {
		font-size: 2.6em;
	}

	@media (max-aspect-ratio: 9/10) {
		.projects {
			grid-template: auto minmax(0, 1fr) auto / minmax(0, 1fr);
		}
		ul {
			gap: 0.1em 1.1em;
		}
		.pick {
			font-size: 1.5em;
		}
		.main {
			min-height: 11em;
		}
		/* the highlighted name says it already */
		h2.pixel {
			display: none;
		}
	}
	@media (max-height: 480px) and (min-aspect-ratio: 9/10) {
		.projects {
			grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
		}
		.pick {
			font-size: 1.4em;
		}
		h2.pixel {
			display: none;
		}
		article {
			gap: 0.5em;
		}
	}
</style>
