// Svelte action: text decodes from random glyphs when it scrolls into view.
// Usage: <h2 use:scramble>Text</h2>. Pass a new string to re-run it.
const GLYPHS = '!<>-_\\/[]{}=+*^?#~≈░▒';

export function scramble(node, text) {
	const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
	let target = text ?? node.textContent;
	node.textContent = target;
	let frame;

	function run() {
		if (reduce) {
			node.textContent = target;
			return;
		}
		cancelAnimationFrame(frame);
		const start = performance.now();
		const tick = (now) => {
			const revealed = Math.floor((now - start) / 28);
			node.textContent = [...target]
				.map((c, i) =>
					i < revealed || c === ' ' ? c : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
				)
				.join('');
			if (revealed < target.length) frame = requestAnimationFrame(tick);
		};
		frame = requestAnimationFrame(tick);
	}

	const io = new IntersectionObserver(([e]) => {
		if (e.isIntersecting) {
			run();
			io.disconnect();
		}
	});
	io.observe(node);

	return {
		update(next) {
			target = next;
			run();
		},
		destroy() {
			io.disconnect();
			cancelAnimationFrame(frame);
		}
	};
}
