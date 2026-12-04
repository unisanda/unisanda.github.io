# My games

The games I'm playing, have finished and love most, at `/test3/my-games/`. A small preview tile ("My games") sits at the end of the link tiles on `/test3/`; clicking anywhere on the tile, or its "View my games" button, opens this page. It's also in the pages menu and in search.

## Updating the list

Edit only `games.js`. It has three lists: `playing`, `finished` and `favorites`. Each game:

| field | |
|---|---|
| `title` | game name |
| `title_ar` | Arabic name (optional) |
| `platforms` | any of `pc`, `ps`, `xbox`, `switch`, `mac`, `ios`, `android` |
| `cover` | image in `covers/`, e.g. `'covers/game-name.jpg'` (portrait 2:3, e.g. 600×900). Without one, a plain maroon cover with the title is shown. |
| `finished` | `'YYYY-MM-DD'`, for games in `finished` (sorted newest first automatically) |
| `url` | optional link: store page, review or video |

The tile on the links page shows the first two `playing` games and the two most recently finished.

The entries there now are placeholders (`placeholder: true`), shown with a "Placeholder" label, just to preview the layout. Delete them when adding real games.

## Files

- `games.js` – the list
- `shared.js` – covers, titles and sorting, used by both the page and the tile
- `my-games.js`, `my-games.css`, `index.html` – the page
- `widget.js` – fills the tile on the links page (tile markup in `../index.html`, styles at the end of `../styles.css`)

No external services or API keys; everything is static.
