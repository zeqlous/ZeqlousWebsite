// `npm run shrink`: turns every full-size screenshot in src/lib/pieces into a small .webp for the
// site, then moves the original to originals/ (which git ignores).
import { existsSync } from 'node:fs';
import { mkdir, readdir, rename, stat } from 'node:fs/promises';
import sharp from 'sharp';

const pieces = 'src/lib/pieces/';
const originals = 'originals/';
await mkdir(originals, { recursive: true });

for (const file of (await readdir(pieces)).filter((f) => /\.(png|jpe?g)$/i.test(f))) {
	const name = file.replace(/\.\w+$/, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
	const small = `${pieces}${name}.webp`;
	if (existsSync(small) || existsSync(originals + file)) {
		console.log(`skipped ${file}: there is already a picture with that name`);
		continue;
	}
	await sharp(pieces + file).resize({ width: 1920, withoutEnlargement: true }).webp({ quality: 80 }).toFile(small);
	await rename(pieces + file, originals + file);
	console.log(`${name}.webp  ${Math.round((await stat(small)).size / 1024)} KB`);
}
