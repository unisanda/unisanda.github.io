/*
  Community vote: the settings behind test3/vote/. Edit only this file to
  change the categories and the options.

    id         a name for this round of voting. Change it to start a new
               round: everyone can vote again, and the Google Sheet keeps
               the rounds apart.
    endpoint   the Google Apps Script web app URL that records the votes
               (see README.md). While it is empty the page is a preview:
               it works, but votes stay on the visitor's own device.
    open       false closes the voting
    closes     optional last day, 'YYYY-MM-DD' (voting closes after it)
    title      page heading, { en, ar }
    categories each one:
      id       short name used in the Sheet, e.g. 'indie'
      title    { en, ar }
      other    true adds a "write another game" box
      options  the choices. Either a name:  'Game name'
               or with a cover:  { name: 'Game name', cover: 'covers/game.jpg' }
               (covers go in vote/covers/, portrait images work best)

  The options below are placeholders (placeholder: true) so the layout can
  be previewed; they show as "Nominee 1", "Nominee 2", ... Replace them
  with the real nominees.
*/
window.UNI_VOTE = {
  id: 'awards-2026',
  endpoint: '',
  open: true,
  closes: '',
  title: { en: 'Best of 2026', ar: 'الأفضل في 2026' },

  categories: [
    {
      id: 'indie',
      title: { en: 'Best indie game of the year', ar: 'أفضل لعبة إندي هذي السنة' },
      other: true,
      options: [
        { placeholder: true }, { placeholder: true }, { placeholder: true },
        { placeholder: true }, { placeholder: true }
      ]
    },
    {
      id: 'goty',
      title: { en: 'Game of the year', ar: 'أفضل لعبة هذي السنة' },
      other: true,
      options: [
        { placeholder: true }, { placeholder: true }, { placeholder: true },
        { placeholder: true }, { placeholder: true }
      ]
    },
    {
      id: 'racing',
      title: { en: 'Best racing game', ar: 'أفضل لعبة سباقات' },
      other: true,
      options: [
        { placeholder: true }, { placeholder: true }, { placeholder: true },
        { placeholder: true }, { placeholder: true }
      ]
    }
  ]
};
