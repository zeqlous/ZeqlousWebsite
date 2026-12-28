import { random } from './random.js';

// The dot-matrix board behind everything. It is a tiny picture, one pixel per lamp, that the
// page stretches up to full size. Sections talk to it with attributes:
//   data-quiet   text lives here: lamps go out, with a scattered edge
//   data-halo    draw a halo the size of this element
//   data-scene   draw one of SCENES here: tunnel, void, sparkle or bars
const WHITE = [243, 243, 239];
const RED = [214, 22, 34];
const BLUE = [70, 130, 255];
const ASH = [104, 93, 82];

const K1 = [0.809016994, -0.587785252];
// distance to the edge of a five-pointed star: negative inside
function starDistance(x, y, r) {
	const inner = 0.46;
	x = Math.abs(x);
	let d = 2 * Math.max(K1[0] * x + K1[1] * y, 0);
	x -= d * K1[0];
	y -= d * K1[1];
	d = 2 * Math.max(-K1[0] * x + K1[1] * y, 0);
	x += d * K1[0];
	y -= d * K1[1];
	x = Math.abs(x);
	y -= r;
	const bx = -K1[1] * inner;
	const by = K1[0] * inner - 1;
	const h = Math.min(Math.max((x * bx + y * by) / (bx * bx + by * by), 0), r);
	return Math.hypot(x - bx * h, y - by * h) * Math.sign(y * bx - x * by);
}

// How big a star would have to be for its outline to pass through this point
function starReach(x, y) {
	const fifth = Math.PI / 5;
	let a = Math.abs(Math.atan2(x, -y)) % (fifth * 2);
	if (a > fifth) a = fifth * 2 - a;
	const d = Math.hypot(x, y);
	const [bx, by] = [0.46 * Math.cos(fifth), 0.46 * Math.sin(fifth)];
	return (d * (Math.cos(a) * by + Math.sin(a) * (1 - bx))) / by;
}

// Each scene says how lit a lamp is: 0 to 1 for white, 0 to -1 for red.
// x and y run from -1 to 1 across the short side of the box; w and h are the box's own limits
// and `lamp` is the size of one lamp.
const SCENES = {
	// stars inside stars, coming towards you
	tunnel(x, y, t, w, h, lamp) {
		const reach = starReach(x, y + 0.06) / 0.98;
		if (reach > 1) return 0;
		const u = reach * Math.min(Math.max(0.2 / lamp, 2), 5) - t * 0.45; // fewer stars in a small box
		if (u - Math.floor(u) > 0.42) return 0;
		return (Math.floor(u) & 1 ? -1 : 1) * Math.min(0.25 + reach, 1);
	},
	// a door in an endless checkered room
	void(x, y, t, w) {
		const horizon = -0.08;
		if (Math.abs(x) < 0.17 && y > -0.62 && y < 0.1) return Math.abs(x) > 0.135 || y < -0.585 ? 1 : x > 0.07 && x < 0.1 && y > -0.27 && y < -0.22 ? 1 : -0.85;
		const depth = y - horizon;
		if (depth < 0.02) return 0;
		const far = 0.5 / depth;
		const fade = 1 - (Math.abs(x) / w) ** 3;
		return (Math.floor(x * far * 3.2 + 40) + Math.floor(far * 4 + t * 0.35)) & 1 ? Math.min(depth * 1.1 + 0.12, 0.72) * fade : 0;
	},
	// the glint on everything in 2002
	sparkle(x, y, t) {
		let lit = 0;
		for (const [cx, cy, size, beat, red] of GLINTS) {
			const s = size * (0.82 + 0.18 * Math.sin(t * beat + cx * 5));
			const dx = Math.abs(x - cx) / s;
			const dy = Math.abs(y - cy) / (s * 1.25);
			const inside = Math.sqrt(dx) + Math.sqrt(dy);
			if (inside < 1) lit = red ? -1 : 1;
		}
		return lit;
	},
	// music bars, with a red lamp resting on top of each
	bars(x, y, t, w, h, lamp) {
		const column = Math.floor((x + w) / lamp + 0.01);
		if (column % 4 === 3) return 0;
		const n = Math.floor(column / 4);
		const row = Math.floor((h * 0.92 - y) / lamp);
		if (row < 0 || row % 3 === 2) return 0;
		const step = Math.floor(row / 3);
		const level = 0.36 + 0.26 * Math.sin(t * 1.9 + n * 0.9) * Math.sin(t * 0.7 + n * 2.3) + 0.24 * Math.abs(Math.sin(t * 1.1 + n * 1.7));
		const top = Math.floor((level * h * 1.8) / lamp / 3);
		return step === top + 1 ? -1 : step < top ? 0.4 + (step / top) * 0.55 : 0;
	}
};
const GLINTS = [
	[0, 0, 0.78, 0.9, false],
	[0.56, -0.56, 0.3, 1.4, true],
	[-0.6, 0.5, 0.24, 1.9, false],
	[-0.52, -0.5, 0.16, 2.3, true],
	[0.6, 0.48, 0.18, 1.7, false]
];

export function createBoard(canvases) {
	const contexts = canvases.map((c) => c.getContext('2d'));
	let cell = 7;
	let cols = 0;
	let rows = 0;
	let image;
	let grain; // one fixed random number per lamp
	let ash;
	let quiet; // 0 where text lives
	let stars = [];
	let halos = [];
	let scenes = [];
	let name = '';
	let born = 0;
	const pointer = { x: -99, y: -99 };

	function measure() {
		const w = innerWidth;
		const h = innerHeight;
		const size = Math.round(Math.min(Math.max(Math.sqrt(w * h) / 160, 5), 12));
		const c = Math.ceil(w / size);
		const r = Math.ceil(h / size);
		if (c === cols && r === rows && size === cell) return;
		[cell, cols, rows] = [size, c, r];
		for (const canvas of canvases) {
			canvas.width = cols;
			canvas.height = rows;
			canvas.style.width = cols * cell + 'px';
			canvas.style.height = rows * cell + 'px';
		}
		image = contexts[0].createImageData(cols, rows);
		grain = new Float32Array(cols * rows);
		ash = new Float32Array(cols * rows);
		quiet = new Float32Array(cols * rows);
		const rnd = random('grain');
		const lattice = Float32Array.from({ length: 4096 }, rnd);
		const soft = (x, y) => {
			const [i, j] = [Math.floor(x), Math.floor(y)];
			const [u, v] = [x - i, y - j].map((t) => t * t * (3 - 2 * t));
			const at = (a, b) => lattice[((b & 63) << 6) | (a & 63)];
			return (at(i, j) * (1 - u) + at(i + 1, j) * u) * (1 - v) + (at(i, j + 1) * (1 - u) + at(i + 1, j + 1) * u) * v;
		};
		for (let y = 0, k = 0; y < rows; y++)
			for (let x = 0; x < cols; x++, k++) {
				grain[k] = rnd();
				const cloud = soft(x / 26, y / 26) * 0.7 + soft(x / 9 + 30, y / 9) * 0.3;
				ash[k] = cloud + (grain[k] - 0.5) * 0.34 > 0.56 ? 0.34 : 0;
			}
	}

	const boxes = (root, attribute) =>
		[...root.querySelectorAll(`[${attribute}]`)]
			.map((el) => [el.getBoundingClientRect(), el.getAttribute(attribute)])
			.filter(([b]) => b.width && b.height)
			.map(([b, value]) => ({ value, l: b.left / cell, t: b.top / cell, r: b.right / cell, b: b.bottom / cell }));

	// Call after anything moves
	function layout(root, section) {
		measure();
		if (section !== name) born = performance.now();
		name = section;
		const text = boxes(root, 'data-quiet');
		halos = boxes(root, 'data-halo');
		scenes = boxes(root, 'data-scene');

		quiet.fill(1);
		const EDGE = 5;
		for (const b of text)
			for (let y = Math.max(Math.floor(b.t - EDGE), 0); y < Math.min(b.b + EDGE, rows); y++)
				for (let x = Math.max(Math.floor(b.l - EDGE), 0); x < Math.min(b.r + EDGE, cols); x++) {
					const away = Math.max(b.l - x, x + 1 - b.r, b.t - y, y + 1 - b.b, 0) / EDGE;
					if (grain[y * cols + x] * 1.1 > away) quiet[y * cols + x] = 0;
				}

		// The same spots are tried in the same order every time, so stars hold still as the window changes.
		const rnd = random('stars ' + section);
		const busy = [...text, ...halos, ...scenes];
		const solid = [...root.querySelectorAll('.window, nav')].map((el) => el.getBoundingClientRect());
		const scale = Math.sqrt(cols * rows);
		stars = [];
		for (let i = 0; i < 150 && stars.length < 34; i++) {
			const x = rnd() * cols;
			const y = rnd() * rows;
			const r = scale * (i < 26 ? 0.07 + rnd() * 0.05 : i < 70 ? 0.035 + rnd() * 0.02 : 0.016 + rnd() * 0.012);
			const star = { x, y, r, turn: rnd() * 7, spin: (rnd() - 0.5) * 0.22, kind: rnd(), red: rnd() < 0.3, blink: rnd() * 9 };
			if (busy.some((b) => x > b.l - r * 0.7 && x < b.r + r * 0.7 && y > b.t - r * 0.7 && y < b.b + r * 0.7)) continue;
			// one that a window would mostly cover is wasted
			if (solid.some((s) => x * cell > s.left && x * cell < s.right && y * cell > s.top && y * cell < s.bottom)) continue;
			if (stars.some((s) => Math.hypot(s.x - x, s.y - y) < (s.r + r) * 0.92)) continue;
			stars.push(star);
		}
	}

	function light(x, y, colour, power) {
		x |= 0;
		y |= 0;
		if (x < 0 || y < 0 || x >= cols || y >= rows) return;
		const k = y * cols + x;
		const p = power * quiet[k];
		for (let c = 0; c < 3; c++) image.data[k * 4 + c] = Math.max(image.data[k * 4 + c], colour[c] * p);
	}

	function draw(now, blue) {
		if (!image) return;
		const t = now / 1000;
		const lit = blue ? BLUE : WHITE;
		const hot = blue ? [150, 215, 255] : RED;
		for (let k = 0; k < grain.length; k++) {
			const p = ash[k] * quiet[k];
			image.data[k * 4] = ASH[0] * p;
			image.data[k * 4 + 1] = ASH[1] * p;
			image.data[k * 4 + 2] = ASH[2] * p * (blue ? 2 : 1);
			image.data[k * 4 + 3] = 255;
		}

		const grown = Math.min((now - born) / 700, 1);
		const open = 1 - (1 - grown) ** 3;
		for (const s of stars) {
			const near = Math.hypot(s.x - pointer.x, s.y - pointer.y) < s.r;
			const r = s.r * open * (near ? 1.12 : 1);
			if (r < 1) continue;
			const angle = s.turn + s.spin * t + (1 - open) * 2;
			const [sin, cos] = [Math.sin(angle), Math.cos(angle)];
			const thick = Math.max(r * 0.2, 1.1);
			const dim = r < 5 ? 0.55 + 0.45 * Math.sin(t * 1.7 + s.blink) : 1;
			const colour = s.red !== near ? hot : lit;
			for (let y = Math.floor(s.y - r); y <= s.y + r; y++)
				for (let x = Math.floor(s.x - r); x <= s.x + r; x++) {
					const dx = x + 0.5 - s.x;
					const dy = y + 0.5 - s.y;
					const u = dx * cos - dy * sin;
					const v = -(dx * sin + dy * cos);
					const d = starDistance(u, v, r);
					if (d > 0) continue;
					const worn = grain[Math.min(Math.max(y * cols + x, 0), grain.length - 1)];
					const edge = d > -0.7 && worn < 0.4 ? 0.45 : 1;
					if (s.kind < 0.22) light(x, y, colour, (worn < 0.12 ? 0.3 : 0.86) * edge * dim);
					else if (d > -thick) light(x, y, colour, 0.94 * edge * dim);
					else if (s.kind > 0.72 && r > 9) {
						const e = starDistance(u, v, r * 0.42);
						if (e < 0 && e > -Math.max(thick * 0.55, 1)) light(x, y, s.red ? lit : hot, 0.9);
					}
				}
		}

		for (const b of halos) {
			const [cx, cy, rx, ry] = [(b.l + b.r) / 2, (b.t + b.b) / 2, (b.r - b.l) / 2, (b.b - b.t) / 2];
			ring(cx, cy, rx * open, ry * open, 0, t * 0.5, hot, 0);
			ring(cx, cy, (rx + 1) * open, (ry + 1) * open, 0, t * 0.5, hot, 0);
			ring(cx, cy, rx * 1.18 * open, ry * 1.3 * open, 0, -t * 0.25, lit, 26);
		}
		for (const b of scenes) {
			const scene = SCENES[b.value];
			if (!scene) continue;
			const [cx, cy] = [(b.l + b.r) / 2, (b.t + b.b) / 2];
			const half = Math.min(b.r - b.l, b.b - b.t) / 2;
			const [w, h] = [Math.min((b.r - b.l) / 2 / half, 1.7), (b.b - b.t) / 2 / half];
			for (let y = Math.floor(b.t); y < b.b; y++)
				for (let x = Math.floor(b.l); x < b.r; x++) {
					const u = (x + 0.5 - cx) / half / open;
					const v = (y + 0.5 - cy) / half / open;
					if (Math.abs(u) > w || Math.abs(v) > h) continue;
					const p = scene(u, v, t, w, h, 1 / half);
					if (p) light(x, y, p < 0 ? hot : lit, Math.abs(p) * 0.95);
				}
		}
		for (const c of contexts) c.putImageData(image, 0, 0);
	}

	// an ellipse; `gaps` breaks it into turning ticks
	function ring(cx, cy, rx, ry, tilt, turn, colour, gaps) {
		const steps = Math.ceil(Math.max(rx, ry) * 9);
		const [sin, cos] = [Math.sin(tilt), Math.cos(tilt)];
		for (let i = 0; i < steps; i++) {
			const a = (i / steps) * Math.PI * 2;
			if (gaps && Math.sin((a + turn) * gaps) < 0) continue;
			const x = Math.cos(a) * rx;
			const y = Math.sin(a) * ry;
			light(cx + x * cos - y * sin, cy + x * sin + y * cos, colour, 0.75 + 0.25 * Math.sin(a * 2 + turn * 4));
		}
	}

	return {
		layout,
		draw,
		point: (x, y) => ((pointer.x = x / cell), (pointer.y = y / cell)),
		get cell() {
			return cell;
		}
	};
}
