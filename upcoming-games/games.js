/*
  Upcoming games — layout test 2 (static grid, like the social posts)

  month      YYYY-MM, used for the heading and the "NOV" labels
  hero       the round month artwork shown at the top
  games      one entry per game, any order (the page sorts by date):
    title      game name
    date       YYYY-MM-DD
    platforms  any of: switch, xbox, pc, ps, mac, ios, android, youtube
    players    any of: single (one person), coop (two people),
               multi (a group of three)   — icons on the poster
    arabic     true when the game supports Arabic (green "ع"), false = red
    hot        true for a fire badge on the most anticipated games
    dlc        true to add a "DLC" tag
    tag        any short text tag, e.g. '1.0'
    event      true for a show rather than a game (no Arabic / player badges)
    gamePass   true/false to force the Game Pass badge (normally found
               automatically in Microsoft's Game Pass catalog)
    poster     image in ./posters (2:3 works best)
    url        store or official page (optional)

  hide       Steam app ids from steam.json that should never be shown

  The page also loads steam.json (refreshed hourly by a GitHub Action):
  the month's 12 most popular Steam games, with Arabic support, player
  modes and the consoles each one is also on. Games listed here win over
  the same game from Steam.

  Games, dates, platforms and badges follow Unisanda's December 2026 posts.
  Posters are Steam library art; Petit Planet, Silver Palace, Wonderfall,
  Cronos: Lazarus, Silksong: Sea of Sorrow and the two award shows are cut
  from the posts.
*/
window.UPCOMING2 = {
  month: '2026-12',
  hero: 'hero-2026-12.webp',
  // Steam games never to show, even if the hourly feed picks them
  hide: [2540650],   // Keyframes
  games: [
    { title: 'Hela: of Mice & Magic', date: '2026-12-01', platforms: ['ps', 'xbox', 'pc', 'switch'], players: ['single', 'coop'], arabic: false, poster: 'posters/hela.jpg', url: 'https://store.steampowered.com/app/3161310/' },
    { title: 'Blind Descent', date: '2026-12-02', platforms: ['pc'], players: ['single', 'coop'], arabic: false, poster: 'posters/blind-descent.jpg', url: 'https://store.steampowered.com/app/1209970/' },
    { title: 'Luma Island', date: '2026-12-02', platforms: ['xbox', 'ps'], players: ['single', 'coop'], arabic: true, poster: 'posters/luma-island.jpg', url: 'https://store.steampowered.com/app/2408820/' },
    { title: 'Mombo Combo Legacy', date: '2026-12-02', platforms: ['switch', 'pc'], players: ['single'], arabic: false, poster: 'posters/mombo-combo-legacy.jpg', url: 'https://store.steampowered.com/app/4194840/' },
    { title: 'Rayman Legends Retold', date: '2026-12-03', platforms: ['switch', 'xbox', 'pc', 'ps'], players: ['single'], arabic: false, hot: true, poster: 'posters/rayman-legends-retold.jpg', url: 'https://store.steampowered.com/app/4084710/' },
    { title: 'Warhammer 40,000: Dawn of War IV', date: '2026-12-03', platforms: ['pc'], players: ['single', 'multi'], arabic: false, hot: true, poster: 'posters/dawn-of-war-4.jpg', url: 'https://store.steampowered.com/app/2272360/' },
    { title: 'Edge of Memories', date: '2026-12-03', platforms: ['xbox', 'pc', 'ps'], players: ['single'], arabic: false, poster: 'posters/edge-of-memories.jpg', url: 'https://store.steampowered.com/app/2738170/' },
    { title: 'Cronos: Lazarus', date: '2026-12-03', platforms: ['ps', 'pc', 'xbox'], players: ['single'], arabic: false, hot: true, dlc: true, poster: 'posters/cronos-lazarus.jpg', url: 'https://store.steampowered.com/app/4768180/' },
    { title: 'HUNGER', date: '2026-12-03', platforms: ['pc'], players: ['multi'], arabic: false, poster: 'posters/hunger.jpg', url: 'https://store.steampowered.com/app/1752080/' },
    { title: 'Apple Crumble', date: '2026-12-03', platforms: ['pc'], players: ['single'], arabic: false, poster: 'posters/apple-crumble.jpg', url: 'https://store.steampowered.com/app/4110770/' },
    { title: 'Zero Hour', date: '2026-12-03', platforms: ['xbox', 'ps'], players: ['multi'], arabic: false, poster: 'posters/zero-hour.jpg', url: 'https://store.steampowered.com/app/1359090/' },
    { title: 'Sneak & Snitch', date: '2026-12-04', platforms: ['pc'], players: ['multi'], arabic: true, poster: 'posters/sneak-and-snitch.jpg', url: 'https://store.steampowered.com/app/5051250/' },
    { title: 'Petit Planet', date: '2026-12-04', platforms: ['ios', 'pc', 'android'], players: ['single', 'coop'], arabic: false, hot: true, poster: 'posters/petit-planet.jpg' },
    { title: 'Muri: Wildwoods', date: '2026-12-07', platforms: ['pc'], players: ['single'], arabic: false, poster: 'posters/muri-wildwoods.jpg', url: 'https://store.steampowered.com/app/3284200/' },
    { title: 'The Regreening', date: '2026-12-07', platforms: ['pc'], players: ['single'], arabic: false, poster: 'posters/the-regreening.jpg', url: 'https://store.steampowered.com/app/3419080/' },
    { title: 'Trollheim: Gnomes', date: '2026-12-07', platforms: ['pc'], players: ['single', 'coop'], arabic: false, poster: 'posters/trollheim-gnomes.jpg', url: 'https://store.steampowered.com/app/4139890/' },
    { title: 'Guns of Eschaton', date: '2026-12-08', platforms: ['xbox', 'pc', 'ps'], players: ['single', 'multi'], arabic: false, hot: true, poster: 'posters/guns-of-eschaton.jpg', url: 'https://store.steampowered.com/app/3734220/' },
    { title: 'Don\'t Fret', date: '2026-12-08', platforms: ['xbox', 'pc', 'ps'], players: ['single'], arabic: false, poster: 'posters/dont-fret.jpg', url: 'https://store.steampowered.com/app/2716830/' },
    { title: 'REPLACED', date: '2026-12-08', platforms: ['android'], players: ['single'], arabic: true, poster: 'posters/replaced.jpg', url: 'https://store.steampowered.com/app/1663850/' },
    { title: 'Edenfall: Legacy of the First Wardens', date: '2026-12-08', platforms: ['pc'], players: ['single'], arabic: false, poster: 'posters/edenfall.jpg', url: 'https://store.steampowered.com/app/2249060/' },
    { title: 'Wonderfall', date: '2026-12-09', platforms: ['pc'], players: ['single'], arabic: false, poster: 'posters/wonderfall.jpg', url: 'https://store.steampowered.com/app/3444810/' },
    { title: 'Winter Whiskers', date: '2026-12-09', platforms: ['pc'], players: ['single'], arabic: false, poster: 'posters/winter-whiskers.jpg', url: 'https://store.steampowered.com/app/4484810/' },
    { title: 'Dispatch', date: '2026-12-09', platforms: ['ios', 'android'], players: ['single'], arabic: false, hot: true, poster: 'posters/dispatch.jpg', url: 'https://store.steampowered.com/app/2592160/' },
    { title: 'Professor Layton and the New World of Steam', date: '2026-12-10', platforms: ['switch', 'pc', 'ps'], players: ['single'], arabic: false, hot: true, poster: 'posters/professor-layton-nwos.jpg', url: 'https://store.steampowered.com/app/3384600/' },
    { title: 'Attack on Titan 3', date: '2026-12-10', platforms: ['switch', 'xbox', 'pc', 'ps'], players: ['single'], arabic: false, hot: true, poster: 'posters/attack-on-titan-3.jpg', url: 'https://store.steampowered.com/app/2916700/' },
    { title: 'The Game Awards', date: '2026-12-10', platforms: ['youtube'], hot: true, event: true, poster: 'posters/the-game-awards.jpg', url: 'https://thegameawards.com/' },
    { title: 'Cat Me If You Can', date: '2026-12-10', platforms: ['switch', 'xbox'], players: ['single'], arabic: false, poster: 'posters/cat-me-if-you-can.jpg', url: 'https://store.steampowered.com/app/3170490/' },
    { title: '4:AM', date: '2026-12-10', platforms: ['pc'], players: ['single'], arabic: false, poster: 'posters/4am.jpg', url: 'https://store.steampowered.com/app/2537270/' },
    { title: 'Path of Exile 2', date: '2026-12-11', platforms: ['xbox', 'pc', 'ps'], players: ['single', 'coop'], arabic: false, hot: true, tag: '1.0', poster: 'posters/path-of-exile-2.jpg', url: 'https://store.steampowered.com/app/2694490/' },
    { title: 'Hollow Knight: Silksong – Sea of Sorrow', date: '2026-12-11', platforms: ['switch', 'xbox', 'pc', 'ps'], players: ['single'], arabic: false, hot: true, dlc: true, poster: 'posters/silksong-sea-of-sorrow.jpg', url: 'https://store.steampowered.com/app/1030300/' },
    { title: 'Silver Palace', date: '2026-12-14', platforms: ['ios', 'switch', 'xbox', 'pc', 'ps', 'android'], players: ['single', 'coop'], arabic: true, hot: true, poster: 'posters/silver-palace.jpg' },
    { title: 'Grand Game Awards', date: '2026-12-17', platforms: ['youtube'], hot: true, event: true, poster: 'posters/grand-game-awards.jpg' }
  ]
};
