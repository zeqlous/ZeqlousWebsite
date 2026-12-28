# Pictures and clips

Name a picture or clip after the `id` of the piece it belongs to. Anything after the `id` becomes the caption: `apex-funny-moment.png` shows as "funny moment". To choose the order or write a better caption, list the file in `src/lib/data/pictures.json`.

After adding screenshots, run `npm run shrink` so the site stays fast.

| For | File names |
|---|---|
| Games | `minecraft`, `apex`, `destiny`, `drg`, `lego`, `subnautica`, ... (ids in `games.json`) |
| Projects | `cork`, `pack-opener`, `zeqlous-website` |
| Hall of fame | `getting-over-it`, `apex-masters`, `hive-skywars`, `lego-100` |
| Music lists | `favorites`, `soundtracks`, or any `id` you give a song |

- Pictures: `.png`, `.jpg`, `.jpeg`, `.webp`, `.gif`. Clips: `.mp4`, `.webm` (start muted; keep them short, under about 20 MB). Any shape; nothing is cropped.
- Add as many as you like to one piece. Games show them all as a sheet; elsewhere, arrows to flip through them appear on their own.
- `getting-over-it` is both a game and an achievement, and its picture is listed once for both.
- A piece with no picture shows an animated star scene instead.
- `me` is the picture on the first page. Until there is one, a star shows there.
- Pictures become public when the site is deployed, so crop out anything private first.
