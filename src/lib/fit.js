// Sizes a section so all of it is on screen. Text starts at a comfortable size for the window
// and only shrinks if something would be cut off. Pictures take whatever room is left over.
const SMALLEST = 9; // px. Below this nobody could read it, so the section may scroll instead.

export function fit(node) {
	const fits = () => node.scrollHeight <= node.clientHeight + 1 && node.scrollWidth <= node.clientWidth + 1;

	function resize() {
		const { clientWidth: w, clientHeight: h } = node;
		if (!w || !h) return;
		const comfortable = Math.min(Math.max(Math.sqrt(w * h) / 60, 16), 34);
		const size = (px) => (node.style.fontSize = px + 'px');
		node.style.overflow = 'hidden';
		size(comfortable);
		if (!fits()) {
			let lo = SMALLEST;
			let hi = comfortable;
			while (hi - lo > 0.15) {
				const mid = (lo + hi) / 2;
				size(mid);
				if (fits()) lo = mid;
				else hi = mid;
			}
			size(lo);
			if (!fits()) node.style.overflow = 'hidden auto';
		}
		node.dispatchEvent(new CustomEvent('fitted', { bubbles: true }));
	}

	resize();
	const watch = new ResizeObserver(resize);
	watch.observe(node);
	// picking something can bring in more than was there before
	const swaps = new MutationObserver(resize);
	swaps.observe(node, { childList: true, subtree: true });
	document.fonts.addEventListener('loadingdone', resize);
	return () => {
		watch.disconnect();
		swaps.disconnect();
		document.fonts.removeEventListener('loadingdone', resize);
	};
}
