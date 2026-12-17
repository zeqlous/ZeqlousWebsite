# ZEQLOUS

Personal portfolio of Aiden Oltman: a dive through an ASCII ocean, with dev work, games, a hall of fame, swimming, and languages at different depths.

Built with SvelteKit 3 (Svelte 5), Tailwind CSS 4 and Vite, exported as a static site and deployed to GitHub Pages.

## Updating content

Everything shown on the site lives in `src/lib/data/`:

- `profile.json`: about, projects, skills, links, athletics, language blurbs
- `games.json`: only the games listed here appear. Fill in `take` with your thoughts; `featured: true` games need `hours`.
- `achievements.json`: the Hall of Fame (`title`, `game`, `date`, `story`, optional `proof` link)

Edit, push to `main`, and the GitHub Actions workflow rebuilds and deploys the site.

## Development

```bash
npm install
npm run dev      # local dev server
npm run build    # static build into build/
```

## Notes

- The ocean (`src/lib/components/Ocean.svelte`) is a canvas redrawn every frame; it holds still when the system asks for reduced motion.
- Ocean audio is generated with the Web Audio API (no audio files) and starts muted.
- Easter egg: try the Konami code.
