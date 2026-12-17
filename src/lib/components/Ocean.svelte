<script>
	// Full-screen ASCII ocean. Scroll position = how deep you are.
	// Surface waves at the top, light shafts and drifting texture below,
	// bioluminescent specks in the deep. Mouse leaves ripples + bubbles.
	import { onMount } from 'svelte';

	let canvas;

	onMount(() => {
		const ctx = canvas.getContext('2d');
		const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
		const CW = 10; // cell width px
		const CH = 16; // cell height px
		let W, H, cols, rows;

		const ripples = []; // {x, y, born}
		const bubbles = []; // {x, y, vy, wobble}
		const glow = Array.from({ length: 90 }, (_, i) => ({
			x: Math.random(),
			y: Math.random() * 6, // in screen-heights of world space
			phase: Math.random() * Math.PI * 2,
			hue: i % 3
		}));
		const GLOW_COLORS = ['#5eead4', '#a3e635', '#c084fc'];

		function resize() {
			const dpr = Math.min(devicePixelRatio || 1, 2);
			W = innerWidth;
			H = innerHeight;
			canvas.width = W * dpr;
			canvas.height = H * dpr;
			ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
			ctx.font = '14px ui-monospace, "Cascadia Mono", Consolas, monospace';
			ctx.textBaseline = 'top';
			cols = Math.ceil(W / CW);
			rows = Math.ceil(H / CH);
			if (reduce) draw(0);
		}

		function depthFrac() {
			const max = document.documentElement.scrollHeight - H;
			return max > 0 ? Math.min(scrollY / max, 1) : 0;
		}

		const lerp = (a, b, t) => a + (b - a) * t;
		const mix = (c1, c2, t) =>
			`rgb(${c1.map((v, i) => Math.round(lerp(v, c2[i], t))).join(',')})`;

		let lastRipple = 0;
		function onMove(e) {
			const now = performance.now();
			if (now - lastRipple > 90) {
				ripples.push({ x: e.clientX, y: e.clientY, born: now });
				if (ripples.length > 8) ripples.shift();
				lastRipple = now;
			}
			if (Math.random() < 0.25) spawnBubble(e.clientX, e.clientY);
		}
		function onClick(e) {
			for (let i = 0; i < 12; i++) spawnBubble(e.clientX + (Math.random() - 0.5) * 40, e.clientY);
		}
		function spawnBubble(x, y) {
			bubbles.push({ x, y, vy: 40 + Math.random() * 60, wobble: Math.random() * 6 });
			if (bubbles.length > 120) bubbles.shift();
		}

		function draw(now) {
			const t = now / 1000;
			const d = depthFrac();
			const surfaceY = H * 0.62 - scrollY * 0.9;

			// background: night sky above, water darkening with depth
			ctx.fillStyle = mix([8, 47, 73], [1, 6, 12], Math.min(d * 1.4, 1));
			ctx.fillRect(0, 0, W, H);
			if (surfaceY > 0) {
				ctx.fillStyle = '#050a14';
				ctx.fillRect(0, 0, W, Math.max(surfaceY - 20, 0));
			}

			const waterAlpha = Math.max(0.05, 0.45 - d * 0.5);
			const live = ripples.filter((r) => now - r.born < 1400);

			for (let cx = 0; cx < cols; cx++) {
				const px = cx * CW;
				const waveY =
					surfaceY + Math.sin(px * 0.018 + t * 1.3) * 12 + Math.sin(px * 0.047 - t * 0.9) * 6;

				for (let cy = 0; cy < rows; cy++) {
					const py = cy * CH;
					let ch = '';
					let alpha = 0;
					let color = '#7dd3fc';

					if (py < waveY - CH) {
						// sky: sparse twinkling stars
						const h = Math.sin(cx * 12.9898 + cy * 78.233) * 43758.5;
						if (h - Math.floor(h) > 0.992) {
							ch = '.';
							alpha = 0.3 + 0.3 * Math.sin(t * 2 + cx);
							color = '#e2e8f0';
						}
					} else if (py < waveY) {
						ch = Math.sin(px * 0.1 + t * 3) > 0.3 ? '≈' : '~';
						alpha = 0.95;
						color = '#e0f2fe';
					} else if (py < waveY + CH * 2) {
						ch = Math.sin(px * 0.2 - t * 2 + cy) > 0 ? '~' : '-';
						alpha = 0.55;
					} else {
						// underwater texture: two interfering sines = drifting caustics
						const below = (py - waveY) / H;
						const v =
							Math.sin(px * 0.021 + t * 0.6 + py * 0.004) +
							Math.sin(py * 0.033 - t * 0.45 + px * 0.009);
						// light shafts near the surface
						const shaft = Math.max(0, Math.sin(px * 0.012 + py * 0.006 + t * 0.2)) * Math.max(0, 1 - below * 1.5);
						const n = (v + 2) / 4 + shaft * 0.4;
						if (n > 0.62) {
							ch = n > 0.85 ? ':' : n > 0.72 ? '.' : '·';
							alpha = waterAlpha * n * Math.max(0.25, 1 - below * 0.8);
						}
					}

					// mouse ripples: bright ring expanding outward
					for (const r of live) {
						const age = (now - r.born) / 1000;
						const dist = Math.hypot(px - r.x, py - r.y);
						if (Math.abs(dist - age * 180) < 7) {
							ch = py < waveY ? '~' : 'o';
							alpha = Math.max(alpha, 0.7 * (1 - age / 1.4));
							color = '#bae6fd';
						}
					}

					if (ch) {
						ctx.globalAlpha = alpha;
						ctx.fillStyle = color;
						ctx.fillText(ch, px, py);
					}
				}
			}

			// bioluminescence: fades in past ~25% depth, parallax with scroll
			const bio = Math.min(Math.max((d - 0.2) * 2, 0), 1);
			if (bio > 0) {
				for (const g of glow) {
					const y = ((g.y * H - scrollY * 0.35) % (6 * H) + 6 * H) % (6 * H);
					if (y > H) continue;
					const x = g.x * W + Math.sin(t * 0.3 + g.phase) * 20;
					const pulse = 0.5 + 0.5 * Math.sin(t * 1.5 + g.phase);
					ctx.globalAlpha = bio * (0.3 + pulse * 0.7);
					ctx.fillStyle = GLOW_COLORS[g.hue];
					ctx.shadowColor = GLOW_COLORS[g.hue];
					ctx.shadowBlur = 12;
					ctx.fillText(pulse > 0.8 ? '*' : '+', x, y);
				}
				ctx.shadowBlur = 0;
			}

			// bubbles rise to the surface and pop
			for (let i = bubbles.length - 1; i >= 0; i--) {
				const b = bubbles[i];
				b.y -= b.vy / 60;
				if (b.y < surfaceY || b.y < -20) {
					bubbles.splice(i, 1);
					continue;
				}
				ctx.globalAlpha = 0.8;
				ctx.fillStyle = '#e0f2fe';
				ctx.fillText(b.vy > 70 ? 'o' : '°', b.x + Math.sin(b.y * 0.05 + b.wobble) * 4, b.y);
			}
			ctx.globalAlpha = 1;
		}

		let raf;
		const loop = (now) => {
			draw(now);
			raf = requestAnimationFrame(loop);
		};

		resize();
		addEventListener('resize', resize);
		if (reduce) {
			const still = () => draw(0);
			addEventListener('scroll', still, { passive: true });
			return () => {
				removeEventListener('resize', resize);
				removeEventListener('scroll', still);
			};
		}
		addEventListener('pointermove', onMove, { passive: true });
		addEventListener('click', onClick);
		raf = requestAnimationFrame(loop);
		return () => {
			cancelAnimationFrame(raf);
			removeEventListener('resize', resize);
			removeEventListener('pointermove', onMove);
			removeEventListener('click', onClick);
		};
	});
</script>

<canvas bind:this={canvas} aria-hidden="true" class="fixed inset-0 -z-10 h-full w-full"></canvas>
