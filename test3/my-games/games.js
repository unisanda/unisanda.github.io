/*
  My games: the list behind the "My games" page and the small widget on the
  links page. Edit only this file to update both.

  Four lists: playing, finished, want and favorites. Each game:

    title       game name
    title_ar    Arabic name (optional; the English title is used if left out)
    platforms   any of: pc, ps, xbox, switch, mac, ios, android
    cover       image in ./covers, e.g. 'covers/my-game.jpg'
                (portrait 2:3, such as 600x900). Leave it out and a plain
                cover with the title is shown instead.
    finished    'YYYY-MM-DD', only for games in `finished`. Newest first
                is automatic, and the widget shows the two newest.
    url         optional link: store page, your review or a video
    review      id of a review in ../my-reviews/reviews.js; the card then
                shows a "MOHD's review" button and opens the review
    rating      your score out of 10 (optional, shown as a small badge)
    dlc         true for an expansion (shows a "DLC" tag)
    tag         any other short tag, e.g. 'Remake'

  playing, finished and want started from the Stash profile (screenshots,
  Dec 2026), in the same order; ratings are the Stash scores. Covers are
  Steam art, except GTA VI (cut from Stash) and Watch Dogs (box art).
  An entry with placeholder: true is an empty sample card with a
  "Placeholder" label. To add a game, e.g.:

    { title: 'Game name', platforms: ['ps', 'pc'], cover: 'covers/game-name.jpg' }
    { title: 'Game name', platforms: ['switch'], finished: '2026-11-28', cover: 'covers/game-name.jpg' }
*/
window.MY_GAMES = {
  // "Full list on Stash" link at the top of the page (leave empty to hide)
  profile: 'https://stash.games/users/iiMOHD',

  playing: [
    { title: 'Guns of Eschaton', cover: 'covers/guns-of-eschaton.jpg', url: 'https://store.steampowered.com/app/3734220/' },
    { title: 'Grand Theft Auto VI', cover: 'covers/gta-6.jpg', url: 'https://www.rockstargames.com/VI' }
  ],

  // Stash "Beaten", newest first as on Stash (no finish dates there yet)
  finished: [
    { title: 'Silent Hill: Townfall', rating: 8, cover: 'covers/silent-hill-townfall.jpg', url: 'https://store.steampowered.com/app/1636440/' },
    { title: 'Call of Duty: Modern Warfare 4', rating: 10, cover: 'covers/cod-mw4.jpg', url: 'https://store.steampowered.com/app/4435490/' },
    { title: 'The Usual, Please', rating: 8, cover: 'covers/the-usual-please.jpg', url: 'https://store.steampowered.com/app/5394070/' },
    { title: 'Cronos: Lazarus', rating: 8, dlc: true, review: 'cronos-lazarus', cover: 'covers/cronos-lazarus.jpg', url: 'https://store.steampowered.com/app/4768180/' },
    { title: 'Meccha Chameleon', rating: 7, cover: 'covers/meccha-chameleon.jpg', url: 'https://store.steampowered.com/app/4704690/' }
  ],

  // Stash "Want"
  want: [
    { title: 'Beast of Reincarnation', cover: 'covers/beast-of-reincarnation.jpg', url: 'https://store.steampowered.com/app/2001760/' },
    { title: 'Resonance: A Plague Tale Legacy', cover: 'covers/resonance-a-plague-tale-legacy.jpg', url: 'https://store.steampowered.com/app/2713000/' },
    { title: 'Dying Light: The Beast', cover: 'covers/dying-light-the-beast.jpg', url: 'https://store.steampowered.com/app/3008130/' },
    { title: 'Sons of the Forest', cover: 'covers/sons-of-the-forest.jpg', url: 'https://store.steampowered.com/app/1326470/' },
    { title: 'Subnautica', cover: 'covers/subnautica.jpg', url: 'https://store.steampowered.com/app/264710/' },
    { title: 'Little Misfortune', cover: 'covers/little-misfortune.jpg', url: 'https://store.steampowered.com/app/714120/' }
  ],

  favorites: [
    { title: 'Hollow Knight', cover: 'covers/hollow-knight.jpg', url: 'https://store.steampowered.com/app/367520/' },
    { title: 'Watch Dogs', cover: 'covers/watch-dogs.jpg', url: 'https://store.steampowered.com/app/243470/' },
    { title: 'Mafia: Definitive Edition', cover: 'covers/mafia-definitive-edition.jpg', url: 'https://store.steampowered.com/app/1030840/' },
    { title: 'Rainbow Six Siege', cover: 'covers/rainbow-six-siege.jpg', url: 'https://store.steampowered.com/app/359550/' }
  ]
};
