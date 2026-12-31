/*
  Free games — one row per platform.

  Each game:
    title   name on the poster
    poster  image (600x900 works best)
    tag     free | plus | extra | gamepass   (sets the badge colour)
    label   badge text
    note    small line under the title (optional)
    url     opened when the poster is clicked

  Checked on 31 Dec 2026:
  - PC: Steam's API marks all six as free to play.
  - PS Plus monthly games for January 2027 (claim 5 Jan to 1 Feb): Beebom,
    Screen Rant, Final Weapon and others list the same four games. Ghost of
    Yotei Legends is the co-op game without the base game's story.
  - PS Plus Extra: a selection of the December 2026 additions, per Gematsu,
    Push Square and VGC. January's Extra list is announced on 13 Jan.
  - Xbox: Microsoft's Game Pass catalogue lists the "Play now" games as
    included on console, and the four dated ones under "Coming to Game Pass".
    Dates per Pure Xbox and Game Rant.
*/
window.FREE_GAMES = {
  month: 'January 2027',
  month_ar: 'يناير 2027',
  rows: [
    {
      id: 'pc',
      title: 'PC Games',
      title_ar: 'ألعاب الكمبيوتر',
      icon: 'p-pc',
      sub: 'Free to play on Steam',
      sub_ar: 'مجانية على Steam',
      direction: -1,
      games: [
        { title: 'Path of Exile 2', poster: 'posters/path-of-exile-2.jpg', tag: 'free', label: 'Free to play', label_ar: 'مجانية', note: 'Full release · 11 Dec', note_ar: 'الإصدار الكامل · 11 ديسمبر', url: 'https://store.steampowered.com/app/2694490/' },
        { title: 'Where Winds Meet', poster: 'posters/where-winds-meet.jpg', tag: 'free', label: 'Free to play', label_ar: 'مجانية', url: 'https://store.steampowered.com/app/3564740/' },
        { title: 'Marvel Rivals', poster: 'posters/marvel-rivals.jpg', tag: 'free', label: 'Free to play', label_ar: 'مجانية', url: 'https://store.steampowered.com/app/2767030/' },
        { title: 'Call of Duty: Warzone', poster: 'posters/warzone.jpg', tag: 'free', label: 'Free to play', label_ar: 'مجانية', url: 'https://store.steampowered.com/app/1962663/' },
        { title: 'THE FINALS', poster: 'posters/the-finals.jpg', tag: 'free', label: 'Free to play', label_ar: 'مجانية', url: 'https://store.steampowered.com/app/2073850/' },
        { title: 'AION 2', poster: 'posters/aion2.jpg', tag: 'free', label: 'Free to play', label_ar: 'مجانية', url: 'https://store.steampowered.com/app/3393110/' }
      ]
    },
    {
      id: 'ps',
      title: 'PlayStation',
      icon: 'p-ps5',
      sub: 'PS Plus monthly: 5 Jan to 1 Feb · Extra: play now',
      sub_ar: 'ألعاب بلس الشهرية: من 5 يناير إلى 1 فبراير · إكسترا: متوفرة الآن',
      direction: 1,
      games: [
        { title: 'Ghost of Yōtei Legends', poster: 'posters/ghost-of-yotei-legends.jpg', tag: 'plus', label: 'PS Plus', note: 'PS5 · Co-op only', note_ar: 'PS5 · الطور التعاوني فقط', url: 'https://www.playstation.com/en-us/ps-plus/whats-new/' },
        { title: 'Kena: Bridge of Spirits', poster: 'posters/kena.jpg', tag: 'plus', label: 'PS Plus', note: 'PS5 · PS4', url: 'https://www.playstation.com/en-us/ps-plus/whats-new/' },
        { title: 'Party Animals', poster: 'posters/party-animals.jpg', tag: 'plus', label: 'PS Plus', note: 'PS5', url: 'https://www.playstation.com/en-us/ps-plus/whats-new/' },
        { title: 'Tails of Iron 2', poster: 'posters/tails-of-iron-2.jpg', tag: 'plus', label: 'PS Plus', note: 'PS5 · PS4', url: 'https://www.playstation.com/en-us/ps-plus/whats-new/' },
        { title: 'Astro Bot', poster: 'posters/astro-bot.jpg', tag: 'extra', label: 'PS Plus Extra', note: 'PS5', url: 'https://store.playstation.com/en-us/search/Astro%20Bot' },
        { title: 'Dynasty Warriors: Origins', poster: 'posters/dynasty-warriors-origins.jpg', tag: 'extra', label: 'PS Plus Extra', note: 'PS5', url: 'https://store.playstation.com/en-us/search/Dynasty%20Warriors%20Origins' },
        { title: 'The Alters', poster: 'posters/the-alters.jpg', tag: 'extra', label: 'PS Plus Extra', note: 'PS5', url: 'https://store.playstation.com/en-us/search/The%20Alters' },
        { title: 'Marvel Cosmic Invasion', poster: 'posters/marvel-cosmic-invasion.jpg', tag: 'extra', label: 'PS Plus Extra', note: 'PS5 · PS4', url: 'https://store.playstation.com/en-us/search/Marvel%20Cosmic%20Invasion' },
        { title: 'LEGO Party!', poster: 'posters/lego-party.jpg', tag: 'extra', label: 'PS Plus Extra', note: 'PS5 · PS4', url: 'https://store.playstation.com/en-us/search/LEGO%20Party' }
      ]
    },
    {
      id: 'xbox',
      title: 'Xbox',
      icon: 'p-xbox',
      sub: 'New and coming to Game Pass · plans differ by game',
      sub_ar: 'الجديد والقادم على Game Pass · الباقة تختلف حسب اللعبة',
      direction: -1,
      games: [
        { title: 'ARC Raiders', poster: 'posters/arc-raiders.jpg', tag: 'gamepass', label: 'Game Pass', note: 'Play now', note_ar: 'متوفرة الآن', url: 'https://www.xbox.com/en-US/games/store/_/9NDF1F263RZ4' },
        { title: 'Armatus', poster: '../upcoming-games/posters/armatus.jpg', tag: 'gamepass', label: 'Game Pass', note: 'From 7 Jan', note_ar: 'من 7 يناير', url: 'https://www.xbox.com/en-US/games/store/_/9NQPJ4M6SMDF' },
        { title: 'Gears of War: E-Day', poster: 'posters/gears-e-day.jpg', tag: 'gamepass', label: 'Game Pass', note: 'Play now', note_ar: 'متوفرة الآن', url: 'https://www.xbox.com/en-US/games/store/_/9N4PT8HGCDHQ' },
        { title: 'Stranger Than Heaven', poster: '../upcoming-games/posters/stranger-than-heaven.jpg', tag: 'gamepass', label: 'Game Pass', note: 'From 15 Jan', note_ar: 'من 15 يناير', url: 'https://www.xbox.com/en-US/games/store/_/9P8XK6X57GBF' },
        { title: 'Forza Horizon 6', poster: 'posters/forza-horizon-6.jpg', tag: 'gamepass', label: 'Game Pass', note: 'Play now', note_ar: 'متوفرة الآن', url: 'https://www.xbox.com/en-US/games/store/_/9N431PX143P8' },
        { title: 'Tropico 7', poster: '../upcoming-games/posters/tropico-7.jpg', tag: 'gamepass', label: 'Game Pass', note: 'From 28 Jan', note_ar: 'من 28 يناير', url: 'https://www.xbox.com/en-US/games/store/_/9NW6JK0ZC9J6' },
        { title: 'The Precinct', poster: 'posters/the-precinct.jpg', tag: 'gamepass', label: 'Game Pass', note: 'Play now', note_ar: 'متوفرة الآن', url: 'https://www.xbox.com/en-US/games/store/_/9MVJTC8JZ348' },
        { title: 'Witchbrook', poster: '../upcoming-games/posters/witchbrook.jpg', tag: 'gamepass', label: 'Game Pass', note: 'From 28 Jan', note_ar: 'من 28 يناير', url: 'https://www.xbox.com/en-US/games/store/_/9P54Q8W3TF4W' },
        { title: 'Toxic Commando', poster: 'posters/toxic-commando.jpg', tag: 'gamepass', label: 'Game Pass', note: 'Play now', note_ar: 'متوفرة الآن', url: 'https://www.xbox.com/en-US/games/store/_/9MTGCZ84M503' }
      ]
    }
  ]
};
