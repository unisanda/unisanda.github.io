/*
  My games: the list behind the "My games" page and the small widget on the
  links page. Edit only this file to update both.

  Three lists: playing, finished and favorites. Each game:

    title       game name
    title_ar    Arabic name (optional; the English title is used if left out)
    platforms   any of: pc, ps, xbox, switch, mac, ios, android
    cover       image in ./covers, e.g. 'covers/my-game.jpg'
                (portrait 2:3, such as 600x900). Leave it out and a plain
                cover with the title is shown instead.
    finished    'YYYY-MM-DD', only for games in `finished`. Newest first
                is automatic, and the widget shows the two newest.
    url         optional link: store page, your review or a video

  The entries below are placeholders (placeholder: true) so the layout can
  be previewed. They show a "Placeholder" label. Delete them and add your
  own games, for example:

    { title: 'Game name', platforms: ['ps', 'pc'], cover: 'covers/game-name.jpg' }
    { title: 'Game name', platforms: ['switch'], finished: '2026-11-28', cover: 'covers/game-name.jpg' }
*/
window.MY_GAMES = {
  playing: [
    { placeholder: true, platforms: ['pc'] },
    { placeholder: true, platforms: ['ps'] }
  ],

  finished: [
    { placeholder: true, platforms: ['switch'], finished: '2026-11-28' },
    { placeholder: true, platforms: ['pc', 'xbox'], finished: '2026-11-12' },
    { placeholder: true, platforms: ['ps'], finished: '2026-10-30' }
  ],

  favorites: [
    { placeholder: true, platforms: ['pc'] },
    { placeholder: true, platforms: ['ps', 'pc'] },
    { placeholder: true, platforms: ['switch'] },
    { placeholder: true, platforms: ['xbox'] }
  ]
};
