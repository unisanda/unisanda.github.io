/*
  UNISANDA Awards 2026 – Players' Choice: the settings behind test3/vote/.
  Edit only this file to change the awards and the nominees.

    id         a name for this round of voting. Change it to start a new
               round: everyone can vote again, and the Google Sheet keeps
               the rounds apart.
    endpoint   the Google Apps Script web app URL that records the votes
               (see README.md). While it is empty the page is a preview:
               it works, but votes stay on the visitor's own device.
    open       false closes the voting
    closes     optional last day, 'YYYY-MM-DD' (voting closes after it)
    title      page heading, { en, ar };  subtitle  the line above it
    sections   the parts of the page, in order. Each has a title and its
               categories (the awards), numbered 1, 2, 3… down the page:
      id       the award's name in the Sheet. It starts with its number
               (01-, 02-, …) so the results sort in the same order.
      title    { en, ar }
      other    true adds the "Another game? Write its name" choice
      options  the 5 nominees. Either a name:  'Game name'
               or with a cover:  { name: 'Game name', cover: 'covers/game.jpg' }
               (covers go in vote/covers/, portrait images work best)

  The nominees are empty for now: every { placeholder: true } shows as
  "Nominee 1", "Nominee 2", … with a "Placeholder" label. Replace each one
  with the real nominee when the list is ready.
*/
window.UNI_VOTE = {
  id: 'awards-2026',
  endpoint: '',
  open: true,
  closes: '',
  title: { en: 'UNISANDA Awards 2026', ar: 'جوائز UNISANDA 2026' },
  subtitle: { en: "Players' Choice", ar: 'اختيارات اللاعبين' },

  sections: [
    {
      title: { en: 'Main game awards', ar: 'جوائز الألعاب الرئيسية' },
      categories: [
        {
          id: '01-goty',
          title: { en: 'Game of the Year', ar: 'لعبة السنة' },
          other: true,
          options: [
            { placeholder: true }, { placeholder: true }, { placeholder: true },
            { placeholder: true }, { placeholder: true }
          ]
        },
        {
          id: '02-indie',
          title: { en: 'Best Indie Game', ar: 'أفضل لعبة مستقلة (إندي)' },
          other: true,
          options: [
            { placeholder: true }, { placeholder: true }, { placeholder: true },
            { placeholder: true }, { placeholder: true }
          ]
        },
        {
          id: '03-multiplayer',
          title: { en: 'Best Multiplayer Game (online or co-op)', ar: 'أفضل لعبة جماعية (أونلاين أو تعاوني)' },
          other: true,
          options: [
            { placeholder: true }, { placeholder: true }, { placeholder: true },
            { placeholder: true }, { placeholder: true }
          ]
        },
        {
          id: '04-mobile',
          title: { en: 'Best Mobile Game', ar: 'أفضل لعبة جوال' },
          other: true,
          options: [
            { placeholder: true }, { placeholder: true }, { placeholder: true },
            { placeholder: true }, { placeholder: true }
          ]
        }
      ]
    },
    {
      title: { en: 'Story, art and sound', ar: 'القصة والفن والصوت' },
      categories: [
        {
          id: '05-story',
          title: { en: 'Best Story', ar: 'أفضل قصة' },
          other: true,
          options: [
            { placeholder: true }, { placeholder: true }, { placeholder: true },
            { placeholder: true }, { placeholder: true }
          ]
        },
        {
          id: '06-art',
          title: { en: 'Best Art Direction', ar: 'أفضل توجه فني' },
          other: true,
          options: [
            { placeholder: true }, { placeholder: true }, { placeholder: true },
            { placeholder: true }, { placeholder: true }
          ]
        },
        {
          id: '07-soundtrack',
          title: { en: 'Best Soundtrack', ar: 'أفضل موسيقى تصويرية' },
          other: true,
          options: [
            { placeholder: true }, { placeholder: true }, { placeholder: true },
            { placeholder: true }, { placeholder: true }
          ]
        }
      ]
    },
    {
      title: { en: 'Best games by genre', ar: 'أفضل الألعاب حسب النوع' },
      categories: [
        {
          id: '08-action',
          title: { en: 'Best Action Game', ar: 'أفضل لعبة أكشن' },
          other: true,
          options: [
            { placeholder: true }, { placeholder: true }, { placeholder: true },
            { placeholder: true }, { placeholder: true }
          ]
        },
        {
          id: '09-action-adventure',
          title: { en: 'Best Action-Adventure Game', ar: 'أفضل لعبة أكشن ومغامرات' },
          other: true,
          options: [
            { placeholder: true }, { placeholder: true }, { placeholder: true },
            { placeholder: true }, { placeholder: true }
          ]
        },
        {
          id: '10-rpg',
          title: { en: 'Best RPG', ar: 'أفضل لعبة تقمّص أدوار (RPG)' },
          other: true,
          options: [
            { placeholder: true }, { placeholder: true }, { placeholder: true },
            { placeholder: true }, { placeholder: true }
          ]
        },
        {
          id: '11-horror',
          title: { en: 'Best Horror Game', ar: 'أفضل لعبة رعب' },
          other: true,
          options: [
            { placeholder: true }, { placeholder: true }, { placeholder: true },
            { placeholder: true }, { placeholder: true }
          ]
        },
        {
          id: '12-racing',
          title: { en: 'Best Racing Game', ar: 'أفضل لعبة سباقات' },
          other: true,
          options: [
            { placeholder: true }, { placeholder: true }, { placeholder: true },
            { placeholder: true }, { placeholder: true }
          ]
        }
      ]
    }
  ]
};
