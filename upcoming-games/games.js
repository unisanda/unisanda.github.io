/*
  Upcoming games — layout test 2 (static grid, like the social posts)

  month      YYYY-MM: the month the page opens on. The buttons under the
             artwork switch to the other months in the list. A month that
             is over moves to "Past months" by itself: keep its games and
             its artwork here.
  heroes     the round artwork at the top, one per month
  games      one entry per game, any order (the page sorts by date):
    title      game name
    date       YYYY-MM-DD
    platforms  any of: switch, xbox, pc, ps, mac, ios, android, youtube
    players    any of: single (one person), coop (two people),
               multi (a group of three)   — icons on the poster
    arabic     true when the game supports Arabic (green "ع"), false = red,
               'partial' = yellow
    hot        true for a fire badge on the most anticipated games
    dlc        true to add a "DLC" tag
    tag        any short text tag, e.g. '1.0' or 'Early Access'
    event      true for a show rather than a game (no Arabic / player badges)
    gamePass   true/false to force the Game Pass badge (normally found
               automatically in Microsoft's Game Pass catalog)
    poster     image in ./posters (2:3 works best)
    url        store or official page (optional)

  hide       Steam app ids from steam.json that should never be shown

  The page also loads steam.json (refreshed hourly by a GitHub Action):
  the month's 12 most popular Steam games, with Arabic support, player
  modes and the consoles each one is also on. Games listed here win over
  the same game from Steam. When a month ends, its Steam games are saved in
  past/YYYY-MM.json, which is loaded only when a visitor opens that month.

  Games, dates, platforms and badges follow Unisanda's December 2026 and
  January 2027 posts, except the ones marked "added" below.
  Posters are Steam library art; Petit Planet, Silver Palace, Wonderfall,
  Cronos: Lazarus, Silksong: Sea of Sorrow and the two award shows are cut
  from the posts, and so are Among Shadows, Until Dawn 2, Metroid
  Ravenous and Wandering Sword (its Steam art carries a DLC notice).
*/
window.UPCOMING2 = {
  month: '2027-01',
  heroes: {
    '2026-12': 'hero-2026-12.webp',
    '2027-01': 'hero-2027-01.webp'
  },
  // Steam games never to show, even if the hourly feed picks them
  hide: [2540650],   // Keyframes
  games: [
    // December 2026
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
    { title: 'Grand Game Awards', date: '2026-12-17', platforms: ['youtube'], hot: true, event: true, poster: 'posters/grand-game-awards.jpg' },

    // January 2027, from the posts
    { title: 'Emberville', date: '2027-01-07', platforms: ['pc'], players: ['single'], arabic: false, tag: 'Early Access', poster: 'posters/emberville.jpg', url: 'https://store.steampowered.com/app/2295170/' },
    { title: 'Armatus', date: '2027-01-07', platforms: ['switch', 'xbox', 'pc', 'ps'], players: ['single'], arabic: false, poster: 'posters/armatus.jpg', url: 'https://store.steampowered.com/app/3660710/' },
    { title: 'Everholm', date: '2027-01-07', platforms: ['switch', 'xbox', 'ps'], players: ['single'], arabic: false, poster: 'posters/everholm.jpg', url: 'https://store.steampowered.com/app/2312520/' },
    { title: 'Ember and Blade', date: '2027-01-08', platforms: ['pc'], players: ['single'], arabic: true, hot: true, tag: 'Early Access', poster: 'posters/ember-and-blade.jpg', url: 'https://store.steampowered.com/app/3470500/' },
    { title: 'Among Shadows', date: '2027-01-08', platforms: ['pc'], players: ['coop'], arabic: false, poster: 'posters/among-shadows.jpg' },
    { title: 'Emptiness Sire', date: '2027-01-12', platforms: ['pc'], players: ['single'], arabic: false, poster: 'posters/emptiness-sire.jpg', url: 'https://store.steampowered.com/app/3197200/' },
    { title: 'Danganronpa 2x2', date: '2027-01-13', platforms: ['switch', 'xbox', 'pc', 'ps'], players: ['single'], arabic: false, hot: true, poster: 'posters/danganronpa-2x2.jpg', url: 'https://store.steampowered.com/app/3751230/' },
    { title: 'Stranger Than Heaven', date: '2027-01-15', platforms: ['xbox', 'pc', 'ps'], players: ['single'], arabic: 'partial', hot: true, poster: 'posters/stranger-than-heaven.jpg', url: 'https://store.steampowered.com/app/4260840/' },
    { title: 'ANANTA', date: '2027-01-15', platforms: ['ios', 'pc', 'ps', 'android'], players: ['multi'], arabic: true, hot: true, poster: 'posters/ananta.jpg', url: 'https://store.steampowered.com/app/4814120/' },
    { title: 'TankRat', date: '2027-01-15', platforms: ['pc', 'ps'], players: ['single'], arabic: false, poster: 'posters/tankrat.jpg', url: 'https://store.steampowered.com/app/1637460/' },
    { title: 'Arisen Force: Vonimir', date: '2027-01-18', platforms: ['switch', 'xbox', 'pc', 'ps'], players: ['single'], arabic: false, poster: 'posters/arisen-force-vonimir.jpg', url: 'https://store.steampowered.com/app/2359660/' },
    { title: 'Curse of the Crimson Stag', date: '2027-01-18', platforms: ['switch', 'xbox', 'pc', 'ps'], players: ['single'], arabic: false, poster: 'posters/curse-of-the-crimson-stag.jpg', url: 'https://store.steampowered.com/app/4669670/' },
    { title: 'Hellforged', date: '2027-01-18', platforms: ['pc'], players: ['single'], arabic: false, poster: 'posters/hellforged.jpg', url: 'https://store.steampowered.com/app/4554250/' },
    { title: 'Titan Quest II', date: '2027-01-19', platforms: ['xbox', 'pc', 'ps'], players: ['single', 'coop'], arabic: false, hot: true, poster: 'posters/titan-quest-2.jpg', url: 'https://store.steampowered.com/app/1154030/' },
    { title: 'POLYARIS', date: '2027-01-19', platforms: ['pc'], players: ['single'], arabic: false, poster: 'posters/polyaris.jpg', url: 'https://store.steampowered.com/app/2979810/' },
    { title: 'Construction Simulator: Evolution', date: '2027-01-19', platforms: ['pc'], players: ['single'], arabic: false, poster: 'posters/construction-simulator-evolution.jpg', url: 'https://store.steampowered.com/app/2744160/' },
    { title: 'Broken Sword - The Smoking Mirror: Reforged', date: '2027-01-21', platforms: ['xbox', 'pc', 'ps'], players: ['single'], arabic: false, poster: 'posters/broken-sword-2-reforged.jpg', url: 'https://store.steampowered.com/app/3335460/' },
    { title: 'Wandering Sword', date: '2027-01-21', platforms: ['switch', 'xbox', 'ps'], players: ['single'], arabic: false, poster: 'posters/wandering-sword.jpg', url: 'https://store.steampowered.com/app/1876890/' },
    { title: 'SLOP', date: '2027-01-21', platforms: ['pc'], players: ['multi'], arabic: true, poster: 'posters/slop.jpg', url: 'https://store.steampowered.com/app/4221670/' },
    { title: 'Frostrail', date: '2027-01-21', platforms: ['pc'], players: ['single', 'coop'], arabic: false, poster: 'posters/frostrail.jpg', url: 'https://store.steampowered.com/app/3517740/' },
    { title: 'UnderMire', date: '2027-01-22', platforms: ['pc'], players: ['single', 'coop'], arabic: true, poster: 'posters/undermire.jpg', url: 'https://store.steampowered.com/app/3366370/' },
    { title: 'Forza Horizon 6', date: '2027-01-26', platforms: ['ps'], players: ['single', 'coop'], arabic: false, hot: true, poster: 'posters/forza-horizon-6.jpg', url: 'https://store.steampowered.com/app/2483190/' },
    { title: 'Hotel Galactic', date: '2027-01-26', platforms: ['pc'], players: ['single'], arabic: false, tag: '1.0', poster: 'posters/hotel-galactic.jpg', url: 'https://store.steampowered.com/app/2183670/' },
    { title: 'PRISON OF HUSKS', date: '2027-01-27', platforms: ['pc', 'ps'], players: ['single'], arabic: false, poster: 'posters/prison-of-husks.jpg', url: 'https://store.steampowered.com/app/2975260/' },
    { title: 'Witchbrook', date: '2027-01-28', platforms: ['switch', 'xbox', 'pc'], players: ['single', 'coop'], arabic: false, hot: true, poster: 'posters/witchbrook.jpg', url: 'https://store.steampowered.com/app/1846700/' },
    { title: 'Until Dawn 2', date: '2027-01-28', platforms: ['ps'], players: ['single'], arabic: false, hot: true, poster: 'posters/until-dawn-2.jpg' },
    { title: 'Metroid Ravenous', date: '2027-01-28', platforms: ['switch'], players: ['single'], arabic: false, hot: true, poster: 'posters/metroid-ravenous.jpg' },
    { title: 'Fate/EXTRA Record', date: '2027-01-28', platforms: ['switch', 'pc', 'ps'], players: ['single'], arabic: false, poster: 'posters/fate-extra-record.jpg', url: 'https://store.steampowered.com/app/2155070/' },
    { title: 'Tropico 7', date: '2027-01-28', platforms: ['switch', 'xbox', 'pc', 'ps'], players: ['single', 'coop'], arabic: true, poster: 'posters/tropico-7.jpg', url: 'https://store.steampowered.com/app/1853440/' },
    { title: 'Mirth Island', date: '2027-01-28', platforms: ['switch', 'xbox', 'pc', 'ps'], players: ['single'], arabic: true, poster: 'posters/mirth-island.jpg', url: 'https://store.steampowered.com/app/2410360/' },

    // January 2027, added: much-wishlisted games that are not in the posts
    { title: 'ALL PASSENGERS BUCKLE UP', date: '2027-01-12', platforms: ['pc'], players: ['single', 'coop'], arabic: false, poster: 'posters/all-passengers-buckle-up.jpg', url: 'https://store.steampowered.com/app/5604610/' },
    { title: 'Terranigma', date: '2027-01-14', platforms: ['switch', 'xbox', 'pc', 'ps'], players: ['single'], arabic: false, poster: 'posters/terranigma.jpg', url: 'https://store.steampowered.com/app/4193690/' },
    { title: '13Z: The Zodiac Trials', date: '2027-01-14', platforms: ['switch', 'pc', 'ps'], players: ['single', 'coop'], arabic: false, poster: 'posters/13z-the-zodiac-trials.jpg', url: 'https://store.steampowered.com/app/2348250/' },
    { title: 'VOID DIVER: Escape from the Abyss', date: '2027-01-20', platforms: ['pc'], players: ['single', 'coop'], arabic: false, poster: 'posters/void-diver.jpg', url: 'https://store.steampowered.com/app/3438920/' },
    { title: 'Arizona Sunshine', date: '2027-01-21', platforms: ['switch', 'xbox', 'pc', 'ps'], players: ['single', 'coop'], arabic: false, poster: 'posters/arizona-sunshine.jpg', url: 'https://store.steampowered.com/app/4308420/' },
    { title: 'RollerCoaster Tycoon Wonderworks', date: '2027-01-21', platforms: ['pc'], players: ['single'], arabic: false, tag: 'Early Access', poster: 'posters/rollercoaster-tycoon-wonderworks.jpg', url: 'https://store.steampowered.com/app/4734550/' },
    { title: 'Ardenfall', date: '2027-01-25', platforms: ['pc'], players: ['single'], arabic: false, tag: 'Early Access', poster: 'posters/ardenfall.jpg', url: 'https://store.steampowered.com/app/1154960/' }
  ]
};
