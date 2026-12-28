# ZEQLOUS

Aiden's corner of the internet: grungy y2k stars on a dot-matrix screen, with blackletter and plain old windows. The menu sits under the username on the first page and along the top of the others. Every page fits on one screen, with nothing to scroll.

Built with SvelteKit 3 (Svelte 5), Tailwind CSS 4 and Vite, exported as a static site and deployed to GitHub Pages.

## Writing things in

All the words live in `src/lib/data/`. Nothing needs keeping up to date: fill in what you like, when you like. Visitors never see an empty field. While `npm run dev` is running, dashed "to write" notes show what is still blank and which file it is in.

- `games.json`
  - `main` is the ranked list. **The order in the file is the ranking**, so move a game up to move it up. `rankedBy` is the note beside the title; change it if you stop ranking by hours.
  - `take` is your write-up, `rating` is anything you want (a score out of 10 at the start, like "8/10, but...", is shown large), and `facts` holds any details worth showing.
  - `steam` holds the store page's description, shown with a link to the page. `about` is your own description and shows for games without a `steam` part, so delete that part to use yours instead.
  - `links` adds links to a game: `"links": [{ "name": "my best clip", "url": "https://..." }]`
  - `enjoyed` is the unranked list underneath.
- `music.json`
  - `taste` is a few sentences about what you listen to; `genres` and `artists` are plain lists.
  - Each entry in `discs` is a list of songs: `title`, `by`, and `why` you like it. Add an `id` to a song to give it its own cover picture. Its `url` is the "listen" link, and a YouTube link also supplies the picture.
- `profile.json`
  - `me` is your intro, one paragraph per line. `facts` are short label-and-answer lines under it; add, rename or remove any. `topGames` picks the games shown there, by `id`; their hours come from `games.json` and the genres from `music.json`.
  - The star on the first page is a placeholder. Add your own picture as `src/lib/pieces/me.png` (any shape) and it takes over.
  - `socials` are the links on the first page. Give one a `url` to link it, or a `handle` (like Discord) to make it copy when clicked.
  - `projects`: only list ones with a demo or public code. `purpose` is why you made it.
  - Swimming, sports and languages are plain text. Languages are one small line on the first page.
  - `videos`, the video editing you want to show. The thumbnail comes from YouTube on its own. Any kind of YouTube link works:

    ```json
    "videos": [
      { "title": "Name of the video", "url": "https://youtu.be/...", "about": "What it was for (optional)" }
    ]
    ```
- `achievements.json`: the hall of fame. `mark` is the big number, `short` is the name on its button, `story` is the explanation, `date` is optional. The order in the file is the order on the page. `format` picks a special layout: `splits` shows every picture at once in `groups`, and `lego` shows the list in `lego.json`.
- `lego.json`: finished LEGO games and their hours, from the spreadsheet. The total and average work themselves out.
- `pictures.json`: the order and captions of the pictures on each game and achievement.

## Pictures and clips

Drop a picture or a short video clip into `src/lib/pieces/`, named after the `id` of a game, project, achievement, music list or song, and it shows up on that piece. The rest of the name becomes the caption: `apex-funny-moment.png` shows as "funny moment". Any shape works: they are always shown whole, never cropped. Then run `npm run shrink`, which makes screenshots about ten times smaller and moves the originals to `originals/` (kept on your computer only, not in git). See `src/lib/pieces/README.md`.

## Development

```bash
npm install
npm run dev      # local dev server
npm run build    # static build into build/
npm run shrink   # make new screenshots small enough for the web
```

Push to `main` and the GitHub Actions workflow rebuilds and deploys the site.

## How it works

- `src/lib/fit.js` picks the text size for a section. It starts comfortable for the window and only shrinks if something would be cut off. Sizes inside sections are in `em`, so everything scales together. Only if the text would drop below 9px does a section scroll.
- `src/lib/components/Picture.svelte` sizes pictures to whatever room is left, keeping their shape. `Gallery.svelte` shows all of a game's captures at once, `Splits.svelte` and `Bricks.svelte` are the Masters and LEGO layouts, and `Media.svelte` is for everything else.
- `src/lib/board.js` runs the star background live, lamp by lamp; there are no image files behind it. Sections mark where text sits (`data-quiet`) so the lamps go out there, and where the halo (`data-halo`) or a scene (`data-scene`: `tunnel`, `void`, `sparkle` or `bars`) goes. Scenes fill in wherever a piece has no picture yet. To add one, write a function in `SCENES`.
- `src/lib/fonts/` holds a single modified glyph of Handjet (SIL Open Font License, included): a zero without the slash.
- Use the menu or the left and right arrow keys to change page. Links to other sites open in a new tab.
- Easter egg: try the Konami code.
