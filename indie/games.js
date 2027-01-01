/*
  Indie spotlight: the games on /indie/ and in its block on the home page.
  Newest first. While the list is empty both places say that the first games
  are coming soon.

    title      game name
    developer  the studio or person who makes it
    platforms  any of: switch, xbox, pc, ps, mac, ios, android
    poster     image in ./posters (600x900 works best), or a full address
    note       why it is worth a look, in English (one or two sentences)
    note_ar    the same in Arabic
    url        store or official page
    link       'official' when url is the official page (default: 'store')

  Example (copy it between the brackets and fill it in):
    {
      title: '', developer: '', platforms: ['pc'], poster: 'posters/name.jpg',
      note: '',
      note_ar: '',
      url: '', link: 'store'
    },
*/
window.INDIE_SPOTLIGHT = {
  games: [
    {
      title: 'Duck Side of the Moon', developer: 'Starbrew Games', platforms: ['pc'], poster: 'posters/duck-side-of-the-moon.jpg',
      note: 'A cozy space adventure where Doug, an overworked duck astronaut, explores a strange side of the galaxy at his own pace, crafts gadgets, and makes his spaceship a home.',
      note_ar: 'مغامرة فضائية هادئة تلعب فيها بدور Doug، بطة رائد فضاء مرهقة من العمل، تستكشف جهة غريبة من المجرة على مهلها، وتصنع أدوات، وتحوّل سفينتها إلى بيت.',
      url: 'https://store.steampowered.com/app/2959770/', link: 'store'
    }
  ]
};
