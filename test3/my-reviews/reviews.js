/*
  My reviews: one entry per review. Each review has its own page at
  my-reviews/<id>/ (a copy of cronos-lazarus/index.html with the id
  changed), is listed on my-reviews/, and the game's card on My games
  opens it when that game has  review: '<id>'  in my-games/games.js.

    id        folder name, e.g. 'cronos-lazarus'
    game      game name
    type      'quick' (مراجعة سريعة) or 'full' (مراجعة كاملة)
    score     out of 10
    dlc       true for an expansion; base = the main game's name
    art       round artwork from the post (in the review's folder)
    shot      a screenshot shown behind the score (optional)
    cover     2:3 cover for the list (optional; falls back to art)
    playtime  { en, ar } (optional)
    store     store page link (optional)
    lang      language the review was written in ('ar' or 'en')
    body      the review: each string is a paragraph; { h: 'Heading' }
              starts a new section (for full reviews)
    translation  the same review in the other language, same format as
              body (optional). Without it, the page shows body with a note
              saying which language it is in.

  Paths are relative to the my-reviews/ folder.
*/
window.REVIEWS = [
  {
    id: 'cronos-lazarus',
    game: 'Cronos: Lazarus',
    type: 'quick',
    score: 8,
    dlc: true,
    base: 'Cronos: The New Dawn',
    art: 'cronos-lazarus/art.webp',
    shot: 'cronos-lazarus/shot.jpg',
    cover: '../my-games/covers/cronos-lazarus.jpg',
    playtime: { en: 'About 2.5 hours on Medium', ar: 'ساعتين ونصف تقريبًا على الصعوبة المتوسطة' },
    store: 'https://store.steampowered.com/app/4768180/',
    lang: 'ar',
    body: [
      'اضافة تكمل ربط بعض خيوط القصة المقطوعة، وتجاوب على بعض الأسئلة اللي بقيت بعد النهاية',
      'نلعب فيها بشخصية Pathfinder، اللي عنده قدرات جديدة وسلاح جديد، مع نفس اجواء الرعب وحماس القتال!',
      'الالغاز ضعيفة، لكن القصة وبعض الاساليب الجديدة في القتال تعوض عنها. تنوع الاعداء قريب من اللعبة الاساسية The New Dawn، لكن مواجهة الزعيمين كانت مميزة، وحسيت اني كنت بستانس اكثر لو واجهتهم على مستوى الصعوبة الصعب',
      'مدة الاضافة ساعتين ونصف تقريبا على الصعوبة المتوسطة، واشوفها مقبولة مقابل سعرها. واجهتني بعض المشاكل التقنية اللي اضطرتني ارجع لآخر حفظ'
    ],
    translation: [
      'This expansion ties up some of the story’s loose threads and answers some of the questions left after the ending.',
      'You play as the Pathfinder, who has new abilities and a new weapon, with the same horror atmosphere and thrilling combat!',
      'The puzzles are weak, but the story and some of the new combat mechanics make up for it. Enemy variety is close to the main game, The New Dawn, but the two boss fights were a standout, and I felt I would have enjoyed them even more on Hard.',
      'It takes about two and a half hours on Medium, and I find that acceptable for the price. I did run into some technical issues that forced me to go back to my last save.'
    ]
  }
];
