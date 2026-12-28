// Pictures and clips in src/lib/pieces, matched to the `id`s in src/lib/data
import listed from './data/pictures.json';

const files = import.meta.glob('/src/lib/pieces/*.{png,jpg,jpeg,webp,gif,mp4,webm}', { eager: true, query: '?url', import: 'default' });
const urls = Object.fromEntries(Object.entries(files).map(([path, url]) => [path.split('/').pop().replace(/\.\w+$/, ''), url]));

export const isClip = (url) => /\.(mp4|webm)(\?|$)/.test(url);

// Everything listed for a piece in pictures.json, in that order, then any other file named after
// it: `apex` also finds apex.png and apex-funny-moment.mp4, captioned "funny moment".
export function picturesFor(id) {
	const chosen = (listed[id] ?? []).filter(({ file }) => urls[file]);
	const taken = new Set(Object.values(listed).flat().map(({ file }) => file));
	const longer = Object.keys(listed).filter((other) => other.startsWith(id + '-')); // apex-masters is not apex
	const rest = Object.keys(urls)
		.filter((name) => name === id || name.startsWith(id + '-'))
		.filter((name) => !taken.has(name) && !longer.some((other) => name.startsWith(other)))
		.sort((a, b) => a.localeCompare(b, 'en', { numeric: true }))
		.map((file) => ({ file, caption: file.slice(id.length + 1).replace(/^\d+$/, '').replaceAll('-', ' ') }));
	return [...chosen, ...rest].map(({ file, caption }) => ({ url: urls[file], caption }));
}

// Particular files by name, with the captions they have in pictures.json
const captions = Object.fromEntries(Object.values(listed).flat().map(({ file, caption }) => [file, caption]));
export const pictures = (names) => names.filter((name) => urls[name]).map((name) => ({ url: urls[name], caption: captions[name] ?? '' }));
