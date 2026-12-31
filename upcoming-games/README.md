# Upcoming games of this month

The monthly releases page, styled after Unisanda's monthly posts, opened from "Upcoming games of this month" on the links page. (The earlier 3D poster-ring version is kept as an archive at `/upcoming-games-2/`.)

- Top: the round month artwork (`hero-2026-12.webp`, `hero-2027-01.webp`, cut out of the posts with a transparent background).
- Below: one framed poster per game in date order (1st → end of month, same-day games by name). The date sits above each card, platform icons below (PlayStation, Xbox, PC, Switch, Mac/iOS, Android, and YouTube for award shows). Badges on the poster: Arabic support (green ع = supported, yellow = partial, red = not), players (one person = single player, two people = co-op, a group of three = multiplayer), a fire on the most anticipated games, and a DLC or text tag such as "1.0". Award shows (`event: true`) have no Arabic or player badges. Cards tilt slightly under the mouse; nothing scrolls on its own.
- English/Arabic and the background switch work as on the other pages.

To add a month, add its games to the `games` list in `games.js`, its artwork to `heroes`, and posters to `posters/` (2:3 works best). `month` is the month the page opens on; buttons under the artwork switch between months, and a month that is over moves to "Past months" by itself, so keep its games and artwork. The Steam games of a finished month are saved in `past/YYYY-MM.json` by the hourly script and loaded only when a visitor opens that month.

January 2027: games, dates, platforms and badges follow Unisanda's January posts, plus a few much-wishlisted games marked "added" in `games.js`. Among Shadows, Until Dawn 2, Metroid Ravenous and Wandering Sword are cut from the posts; the other posters are Steam library art.

December 2026: games, dates, platforms and badges follow Unisanda's December posts. Posters are Steam library art, except Petit Planet, Silver Palace, Wonderfall (its Steam art says "Demo out now"), Cronos: Lazarus, Silksong: Sea of Sorrow, The Game Awards and Grand Game Awards, which are cut from the posts with their badges removed.

## Top Steam games (live)

The page also loads `steam.json`, refreshed every hour by the "Update game feeds" GitHub Action (`scripts/update-feeds.mjs`): this month's 6 best-selling released and 6 most-wishlisted upcoming Steam games. Games with Steam's LGBTQ+ tag are skipped (`SKIP_TAGS`). For each one the script reads Arabic support and single/multiplayer/co-op from Steam, and checks whether the same game is also on PlayStation, Xbox and Switch through the public PlayStation Store, Microsoft Store and Nintendo (Europe) searches. A console is only marked when the store has a game with the same name (store labels like "Console" or "Deluxe Edition" are allowed). The top 3 sellers and top 2 wishlisted get the fire badge.

Games in `games.js` win over the same game from Steam, so hand-set badges stay. Everything is shown in date order. When the month changes, the page switches to the new month; until a round artwork for it is added to `games.js`, the month name is shown as a heading instead.

SteamDB was tried but blocks automated requests with a browser check, so Steam's own store API is used.

## Game Pass

A small Xbox-green square joins the badges when a game is on Game Pass. The feed script loads Microsoft's public Game Pass lists (`catalog.gamepass.com`: PC, console, all games and "coming to Game Pass") and marks a game when one of its Microsoft Store products with the same name is in them. This is checked for the Steam games and for the hand-picked games in `games.js`; add `gamePass: true` or `false` to a hand-picked game to override it. Day-one games only show once Microsoft adds them to one of these lists.
