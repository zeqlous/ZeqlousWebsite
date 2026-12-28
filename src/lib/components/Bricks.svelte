<script>
	import lego from '#lib/data/lego.json';
	// Every LEGO game finished, longest first. Each has a line of studs as long as its hours.
	const total = lego.reduce((sum, g) => sum + g.hours, 0);
	const most = Math.max(...lego.map((g) => g.hours));
	const stats = [
		[total.toFixed(1), 'total hours'],
		[(total / lego.length).toFixed(1), 'avg hours per game']
	];
</script>

<div class="lego">
	<dl>
		{#each stats as [n, label]}
			<div class="window"><dt class="pixel">{label}</dt><dd class="gothic small">{n}</dd></div>
		{/each}
	</dl>
	<div class="window list">
		<p class="bar">all {lego.length} games, by hours</p>
		<ol class="pixel" style="--rows: {Math.ceil(lego.length / 2)}">
			{#each lego as g}
				<li style="--part: {g.hours / most}"><span>{g.name}</span><b>{g.hours.toFixed(1)}</b><i></i></li>
			{/each}
		</ol>
	</div>
</div>

<style>
	.lego {
		min-width: 0;
		display: grid;
		grid-template-rows: auto auto;
		align-content: start;
		gap: 1em;
	}
	dl {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 1em;
	}
	dl div {
		display: flex;
		flex-wrap: wrap;
		flex-direction: row-reverse;
		align-items: center;
		justify-content: flex-end;
		gap: 0 0.9em;
		padding: 0.3em 1.1em 0.4em;
	}
	dd.gothic {
		font-size: 3.6em;
	}
	dt {
		font-size: 1.35em;
		color: var(--ash);
	}
	ol {
		display: grid;
		grid-auto-flow: column;
		grid-template: repeat(var(--rows), auto) / repeat(2, minmax(0, 1fr));
		gap: 0.14em 2em;
		padding: 0.6em 0.9em 0.8em;
		font-size: 1.2em;
	}
	li {
		display: grid;
		grid-template-columns: minmax(0, 1fr) auto;
		column-gap: 0.8em;
		align-items: baseline;
	}
	li b {
		font-weight: 650;
	}
	/* whole studs only, and always at least one */
	i {
		--stud: 0.42em;
		grid-column: 1 / -1;
		height: var(--stud);
		width: max(var(--stud), round(down, 100% * var(--part), var(--stud)));
		background: radial-gradient(circle, var(--glare) 0 58%, transparent 64%) 0 0 / var(--stud) var(--stud);
	}

	@media (max-aspect-ratio: 9/10) {
		.lego {
			gap: 0.6em;
		}
		dl {
			gap: 0.6em;
		}
		dl div {
			padding: 0.2em 0.7em 0.3em;
		}
		dd.gothic {
			font-size: 2.4em;
		}
		dt {
			font-size: 1.1em;
		}
		ol {
			gap: 0.15em 1em;
			padding: 0.4em 0.7em 0.6em;
			font-size: 1.1em;
			line-height: 1;
		}
	}
	@media (max-height: 480px) and (min-aspect-ratio: 9/10) {
		.lego {
			gap: 0.5em;
		}
		dd.gothic {
			font-size: 1.9em;
		}
		dl div {
			padding-block: 0;
		}
		ol {
			gap: 0 1.4em;
			padding-block: 0.2em 0.4em;
			line-height: 1;
		}
		i {
			--stud: 0.3em;
		}
	}
</style>
