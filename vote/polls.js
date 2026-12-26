/*
  UNISANDA Awards 2026 – Players' Choice: the settings behind vote/.
  Edit only this file to change the awards and the nominees.

    id         a name for this round of voting. Change it to start a new
               round: everyone can vote again, and the Google Sheet keeps
               the rounds apart.
    endpoint   the Google Apps Script web app URL that records the votes
               (see README.md). While it is empty the page is a preview:
               it works, but votes stay on the visitor's own device.
    open       false closes the voting
    closes     optional last day, 'YYYY-MM-DD'. Voting closes by itself at
               the end of that day, Saudi time, for everyone; the page shows
               the date and the time left, and the awards badge goes away.
    title      page heading, { en, ar };  subtitle  the line above it
    sections   the parts of the page, in order. Each has a title and its
               categories (the awards), numbered 1, 2, 3… down the page:
      id       the award's name in the Sheet. It starts with its number
               (01-, 02-, …) so the results sort in the same order.
      title    { en, ar }
      other    true adds the "Another game? Write its name" choice
      otherLabel  { en, ar }, optional: other wording for that choice
      options  the 5 nominees. Either a name:  'Game name'
               or with a cover:  { name: 'Game name', cover: 'covers/game.jpg' }
               (covers go in vote/covers/, portrait images work best)
               Add  from: 'Game name'  to show a small line under the name
               (used for the characters).

  To leave a nominee slot empty for now, use  { placeholder: true }  : it
  shows as "Nominee 3" (its position) with a "Placeholder" label.

  Nominees: Unisanda's own picks, last updated 22 Dec 2026.
*/
window.UNI_VOTE = {
  id: 'awards-2026',
  endpoint: 'https://script.google.com/macros/s/AKfycbwqlgWFFFr4zpZ4lUFcQ0Tw1moQ310FUnJmnEKxz3ha3oEf6vvbZN9FuuV34NDWBw7f/exec',
  open: true,
  closes: '2027-01-02',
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
            'Resident Evil Requiem',
            'Phantom Blade Zero',
            'CONTROL Resonant',
            '007 First Light',
            'Grand Theft Auto VI'
          ]
        },
        {
          id: '02-indie',
          title: { en: 'Best Indie Game', ar: 'أفضل لعبة مستقلة (إندي)' },
          other: true,
          options: [
            'Big Walk',
            'Orbitals',
            'Mewgenics',
            'Mina the Hollower',
            'Denshattack!'
          ]
        },
        {
          id: '03-multiplayer',
          title: { en: 'Best Multiplayer Game (online or co-op)', ar: 'أفضل لعبة جماعية (أونلاين أو تعاوني)' },
          other: true,
          options: [
            'Big Walk',
            'Marathon',
            'Meccha Chameleon',
            'REANIMAL',
            'Call of Duty: Modern Warfare 4'
          ]
        },
        {
          id: '04-mobile',
          title: { en: 'Best Mobile Game', ar: 'أفضل لعبة جوال' },
          other: true,
          options: [
            'Arknights: Endfield',
            'Where Winds Meet',
            'Neverness to Everness',
            'Monster Hunter Outlanders',
            'Pokémon Champions'
          ]
        },
        {
          id: '05-ongoing',
          title: { en: 'Best Ongoing Game', ar: 'أفضل لعبة مستمرة' },
          other: true,
          options: [
            'No Man\'s Sky',
            'Fortnite',
            'ARC Raiders',
            'Warframe',
            'Helldivers 2'
          ]
        },
        {
          id: '06-anticipated',
          title: { en: 'Most Anticipated Game', ar: 'أكثر لعبة منتظرة' },
          other: true,
          options: [
            'The Witcher IV',
            'Fable',
            'Stranger Than Heaven',
            'Kingdom Hearts IV',
            'Resident Evil Veronica'
          ]
        }
      ]
    },
    {
      title: { en: 'Story, art and sound', ar: 'القصة والفن والصوت' },
      categories: [
        {
          id: '07-story',
          title: { en: 'Best Story', ar: 'أفضل قصة' },
          other: true,
          options: [
            '007 First Light',
            'The Blood of Dawnwalker',
            'Resident Evil Requiem',
            'Grand Theft Auto VI',
            'CONTROL Resonant'
          ]
        },
        {
          id: '08-art',
          title: { en: 'Best Art Direction', ar: 'أفضل توجه فني' },
          other: true,
          options: [
            'CONTROL Resonant',
            'MOUSE: P.I. For Hire',
            'Grand Theft Auto VI',
            'The Legend of Zelda: Ocarina of Time',
            'Phantom Blade Zero'
          ]
        },
        {
          id: '09-soundtrack',
          title: { en: 'Best Soundtrack', ar: 'أفضل موسيقى تصويرية' },
          other: true,
          options: [
            'Mixtape',
            'Grand Theft Auto VI',
            'Ace Combat 8: Wings of Theve',
            '007 First Light',
            'CONTROL Resonant'
          ]
        },
        {
          id: '10-character',
          title: { en: 'Best Character', ar: 'أفضل شخصية' },
          other: true,
          otherLabel: { en: 'Someone else?', ar: 'شخصية ثانية؟' },
          options: [
            { name: 'Manni L. Perez', from: 'Grand Theft Auto VI' },
            { name: 'Angela Sant\'Albano', from: 'Resident Evil Requiem' },
            { name: 'Patrick Gibson', from: '007 First Light' },
            { name: 'Marcus Fenix', from: 'Gears of War: E-Day' },
            { name: 'Zoe De Vera', from: 'CONTROL Resonant' }
          ]
        }
      ]
    },
    {
      title: { en: 'Best games by genre', ar: 'أفضل الألعاب حسب النوع' },
      categories: [
        {
          id: '11-action',
          title: { en: 'Best Action Game', ar: 'أفضل لعبة أكشن' },
          other: true,
          options: [
            'Phantom Blade Zero',
            'Onimusha: Way of the Sword',
            '007 First Light',
            'Grand Theft Auto VI',
            'Ace Combat 8: Wings of Theve'
          ]
        },
        {
          id: '12-action-adventure',
          title: { en: 'Best Action-Adventure Game', ar: 'أفضل لعبة أكشن ومغامرات' },
          other: true,
          options: [
            'Grand Theft Auto VI',
            'Resident Evil Requiem',
            'CONTROL Resonant',
            '007 First Light',
            'PRAGMATA'
          ]
        },
        {
          id: '13-rpg',
          title: { en: 'Best RPG', ar: 'أفضل لعبة تقمّص أدوار (RPG)' },
          other: true,
          options: [
            'The Blood of Dawnwalker',
            'Final Fantasy Resonance',
            'Fire Emblem: Fortune’s Weave',
            'Monster Hunter Stories 3: Twisted Reflection',
            'Trails in the Sky 2nd Chapter'
          ]
        },
        {
          id: '14-horror',
          title: { en: 'Best Horror Game', ar: 'أفضل لعبة رعب' },
          other: true,
          options: [
            'Clive Barker’s Hellraiser: Revival',
            'Resident Evil Requiem',
            'Silent Hill: Townfall',
            'REANIMAL',
            'The Sinking City 2'
          ]
        },
        {
          id: '15-racing',
          title: { en: 'Best Racing Game', ar: 'أفضل لعبة سباقات' },
          other: true,
          options: [
            'Star Wars: Galactic Racer',
            'Screamer',
            'Forza Horizon 6',
            'MotoGP 26',
            'RIDE 6'
          ]
        },
        {
          id: '16-family',
          title: { en: 'Best Family Game', ar: 'أفضل لعبة عائلية' },
          other: true,
          options: [
            'Pokémon Pokopia',
            'Big Walk',
            'LEGO Batman: Legacy of the Dark Knight',
            'Minecraft Dungeons II',
            'Orbitals'
          ]
        }
      ]
    }
  ]
};
