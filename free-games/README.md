# Free games — test page

Three shelves of posters, one per platform (PC, PlayStation, Xbox). Each shelf loops forever, drifts slowly on its own (the middle one the other way), and can be dragged, swiped, scrolled sideways on a trackpad or moved with its arrow buttons. Posters lean while the shelf moves fast and curve in at the edges of the screen. Hovering a poster tilts it towards the mouse; clicking opens its store page. A drag never counts as a click.

The background and colour switch come from `../styles.css` and `../app.js`.

## Changing the games

Edit `data.js`. Each shelf has a title, an icon, a subtitle and a list of games; each game has a title, a poster (600×900), a tag (`free`, `plus`, `extra` or `gamepass`, which sets the badge colour), the badge text, an optional small note and a link.

## Sources

What was checked, when and where is written at the top of `data.js`.

## Posters

All artwork belongs to its publishers. Steam library art, except Astro Bot and Ghost of Yōtei Legends (cover art from Wikipedia, not on Steam). AION 2 is a cropped Steam screenshot. The dated Game Pass games reuse the posters in `../upcoming-games/posters/`.

## Free for a limited time (live)

The section at the top lists PC games that are free to keep for a limited time. It reads `live.json`, which the "Update game feeds" GitHub Action (`.github/workflows/update-feeds.yml`, script `scripts/update-feeds.mjs`) refreshes every hour.

- Source: GamerPower's public giveaways API (no key), PC and Epic Games Store full-game giveaways, credited on the page. FreeStuff API v2 is added on top when a `FREESTUFF_API_KEY` repository secret is set (its REST endpoint is in FreeStuff's paid "full" tier). Duplicates are merged.
- Order is fixed: the offer ending soonest comes first, then offers with no end date, newest first. Each card shows the old price, a countdown and the end date. GamerPower end times have no time zone and the time is often a placeholder, so those cards show the date only (read as UTC). Offers that end while the page is open disappear on their own.
