/*
  English / Arabic switch shared by every page of the site.

  - Text in the page is marked with data-i18n="key" (text) or
    data-i18n-attr="aria-label:key;title:key;placeholder:key" (attributes).
  - The choice is saved in localStorage ("uni-lang") and applied before
    first paint by the small script in each page's <head>.
  - Page scripts call UniI18n.onChange(fn) to redraw text they build
    themselves (dates, counts, posters, app descriptions).
*/
(function () {
  'use strict';

  var KEY = 'uni-lang';
  var root = document.documentElement;

  // key: [English, Arabic]
  var S = {
    'lang.label': ['Language', 'اللغة'],
    'lang.en': ['English', 'English'],
    'lang.ar': ['العربية', 'العربية'],
    'theme': ['Switch background colour', 'تبديل لون الخلفية'],
    'loading': ['Loading', 'جاري التحميل'],
    'nf.h1': ['Page not found', 'الصفحة غير موجودة'],
    'lk.title': ['Coming soon', 'قريبًا'],
    'lk.text': ['This page is private for now.', 'هذي الصفحة خاصة حاليًا.'],
    'lk.password': ['Password', 'كلمة السر'],
    'lk.keep': ['Remember me on this device', 'تذكّرني على هذا الجهاز'],
    'lk.open': ['Open', 'افتح'],
    'lk.opening': ['Opening…', 'جاري الفتح…'],
    'lk.wrong': ['That password is not right.', 'كلمة السر غير صحيحة.'],
    'lk.net': ['Could not load the page. Check your connection and try again.', 'ما قدرنا نحمّل الصفحة. تأكد من الاتصال وحاول مرة ثانية.'],
    'nf.text': ["This page doesn't exist, or it has moved.", 'هذي الصفحة غير موجودة أو انتقلت لمكان ثاني.'],
    'nf.home': ['Go to the home page', 'الصفحة الرئيسية'],

    /* links page */
    'home.doc': ['Unisanda — Links', 'Unisanda — الروابط'],
    'home.h1': ['Unisanda links', 'روابط Unisanda'],
    'tile.twitch.sub': ['Live streams · /unimohd', 'بث مباشر · \u2068/unimohd\u2069'],
    'tile.discord.sub': ['Join the server', 'انضم إلى السيرفر'],
    'tile.email': ['Email', 'البريد'],
    'tile.wish': ['Support me for free', 'ادعمني مجانًا'],
    'tile.wish.sub': ['Add The Legend of Khiimori to your wishlist here. I earn a little for each add.', 'أضف \u2068The Legend of Khiimori\u2069 لأمنياتك من هنا، ويوصلني مبلغ بسيط عن كل إضافة'],
    'tile.wish.btn': ['Add to wishlist', 'أضفها لأمنياتك'],
    'tile.donate': ['Donate here', 'ادعمني'],
    'tile.donate.sub': ['Your support helps me keep improving my content. Thank you!', 'دعمك يساعدني أطوّر المحتوى باستمرار، وكثّر الله خيرك'],
    'explore': ['Explore', 'استكشف'],
    'nav.home': ['Home', 'الرئيسية'],
    'nav.upcoming': ['Upcoming games of this month', 'الألعاب القادمة هذا الشهر'],
    'nav.s.upcoming': ['Upcoming games', 'الألعاب القادمة'],
    'nav.s.accounts': ['Accounts', 'حسابات'],
    'nav.d.upcoming': ['Upcoming', 'القادمة'],
    'nav.d.free': ['Free', 'مجانية'],
    'nav.d.vote': ['Awards', 'جوائز'],
    'nav.free': ['Free games', 'ألعاب مجانية'],
    'nav.apps': ['Useful apps', 'برامج مفيدة'],
    'nav.accounts': ['Accounts worth following', 'حسابات تستحق المتابعة'],
    'nav.reviews': ['My reviews', 'مراجعاتي'],
    'nav.mygames': ['My games', 'ألعابي'],
    'nav.vote': ['Awards 2026', 'جوائز 2026'],
    'award.live': ['Live now', 'يحدث الآن'],
    'award.short': ['Awards', 'جوائز 2026'],
    'award.full': ['UNISANDA Awards 2026', 'جوائز UNISANDA 2026'],
    'award.aria': ['UNISANDA Awards 2026: voting is open, vote now', 'جوائز UNISANDA 2026: التصويت مفتوح، صوّت الآن'],

    /* community vote */
    'vt.doc': ["UNISANDA Awards 2026 — Players' Choice", 'جوائز UNISANDA 2026 — اختيارات اللاعبين'],
    'vt.kicker': ['Your voice counts', 'صوتك يفرق'],
    'vt.note': ['One vote per category. Skip any category whose games you haven\'t played. You can change a vote until voting ends.', 'صوت واحد لكل فئة، وتقدر تتخطّى أي فئة ما لعبت ألعابها. وتقدر تغيّر صوتك لين ينتهي التصويت.'],
    'vt.part': ['Part', 'القسم'],
    'vt.sections': ['Sections', 'الأقسام'],
    'vt.end': ['Done? Thanks for voting. You can come back and finish the rest any time.', 'خلصت؟ شكرًا على تصويتك. وتقدر ترجع وتكمل الباقي أي وقت.'],
    'vt.other': ['Another game?', 'لعبة ثانية؟'],
    'vt.other.ph': ['Write its name', 'اكتب اسمها'],
    'vt.submit': ['Vote', 'صوّت'],
    'vt.sending': ['Sending…', 'جاري الإرسال…'],
    'vt.yours': ['Your vote', 'صوتك'],
    'vt.change': ['Change my vote', 'غيّر صوتي'],
    'vt.cancel': ['Cancel', 'إلغاء'],
    'vt.thanks': ['Thanks for voting!', 'شكرًا على تصويتك!'],
    'vt.count': ['{n} of {m} voted', 'صوّتت في {n} من {m}'],
    'vt.error': ['Your vote could not be sent. Check your connection and try again.', 'ما قدرنا نرسل صوتك. تأكد من الاتصال وحاول مرة ثانية.'],
    'vt.preview': ['Preview: votes are not being recorded yet.', 'معاينة: الأصوات ما تتسجل للحين.'],
    'vt.due': ['Last day: {d}', 'آخر يوم: {d}'],
    'vt.left': ['{n} left', 'باقي {n}'],
    'vt.closed': ['Voting has ended. Thank you!', 'انتهى التصويت. شكرًا لكم!'],
    'vt.nominee': ['Nominee', 'مرشح'],

    /* My games: widget on the links page + full page */
    'mg.doc': ['My Games — Unisanda', 'ألعابي — Unisanda'],
    'mg.kicker': ['My gaming shelf', 'رف ألعابي'],
    'mg.h1': ['My games', 'ألعابي'],
    'mg.widget.sub': ['Playing now and recently finished', 'ألعبها الآن وأنهيتها مؤخرًا'],
    'mg.view': ['View my games', 'عرض ألعابي'],
    'mg.playing': ['Currently playing', 'ألعبها حاليًا'],
    'mg.playing.short': ['Playing', 'ألعبها'],
    'mg.finished': ['Recently finished', 'أنهيتها مؤخرًا'],
    'mg.finished.short': ['Finished', 'أنهيتها'],
    'mg.favorites': ['Favorites', 'المفضلة'],
    'mg.want': ['Want to play', 'أبي ألعبها'],
    'mg.rating': ['My score', 'تقييمي'],
    'mg.stash': ['Full list on Stash', 'القائمة الكاملة على Stash'],
    'mg.finishedOn': ['Finished', 'أنهيتها في'],
    'mg.placeholder': ['Placeholder', 'مثال'],
    'mg.placeholder.title': ['Your game here', 'لعبتك هنا'],
    'mg.empty': ['Nothing here yet.', 'لا شيء هنا بعد.'],
    'mg.favorite': ['Favorite', 'مفضلة'],
    'mg.note': ['Covers belong to their publishers.', 'الأغلفة ملك لناشريها.'],
    'rev.doc': ['My Reviews — Unisanda', 'مراجعاتي — Unisanda'],
    'rv.kicker': ['Honest takes on what I play', 'رأيي بصراحة في اللي ألعبه'],
    'rv.quick': ['Quick review', 'مراجعة سريعة'],
    'rv.full': ['Full review', 'مراجعة كاملة'],
    'rv.by': ["MOHD's review", 'مراجعة MOHD'],
    'rv.experience': ['My experience', 'تجربتي'],
    'rv.score': ['My score', 'تقييمي'],
    'rv.inArabic': ['This review is written in Arabic.', 'هذه المراجعة مكتوبة بالعربية.'],
    'rv.inEnglish': ['This review is written in English.', 'هذه المراجعة مكتوبة بالإنجليزية.'],
    'rv.dlcOf': ['DLC for', 'إضافة لـ'],
    'rv.playtime': ['Playtime', 'مدة اللعب'],
    'rv.store': ['Store page', 'صفحة المتجر'],
    'rv.all': ['All reviews', 'كل المراجعات'],
    'rv.read': ['Read review', 'اقرأ المراجعة'],
    'rv.empty': ['No reviews yet.', 'لا توجد مراجعات بعد.'],
    'rv.notfound': ['This review could not be found.', 'لم يتم العثور على هذه المراجعة.'],
    'rail.label': ['Page sections', 'أقسام الصفحة'],
    'about.open': ['About me', 'من أنا'],
    'look.label': ['Look', 'الشكل'],
    'look.pixel': ['Pixel', 'بكسل'],
    'look.soft': ['Smooth', 'ناعم'],
    'look.manga': ['Manga', 'مانجا'],
    'look.night': ['Night', 'ليلي'],
    'look.neon': ['Neon', 'نيون'],
    'pages.more': ['More', 'المزيد'],
    'about.more': ['More about me', 'معلومات عني'],
    'about.hi': ['Hi!', 'هلا!'],
    'about.sub': ['Who is behind Unisanda?', 'مين ورا Unisanda؟'],
    'about.close': ['Close', 'إغلاق'],
    'about.kicker': ['About me', 'من أنا'],
    'about.speaks': ['I speak', 'أتكلم'],
    'about.goal': ['My goal', 'هدفي'],
    'about.loves': ['What I love', 'وش أحب'],
    'about.community': ['The community', 'المجتمع'],
    'about.followers': ['followers across platforms', 'متابع في كل المنصات'],
    'about.follow': ['followers', 'متابع'],
    'rail.links': ['My links', 'روابطي'],
    'search.open': ['Search', 'بحث'],
    'search.label': ['Search', 'بحث'],
    'search.placeholder': ['Type a code or a name', 'اكتب رقمًا أو اسمًا'],
    'search.close': ['Close search', 'إغلاق البحث'],
    'search.go': ['Press Enter to open', 'اضغط Enter للفتح'],
    'search.none': ['Nothing found for that.', 'لا توجد نتيجة لهذا البحث.'],
    'search.code': ['Code', 'رمز'],
    'search.opening': ['Opening…', 'جارٍ الفتح…'],
    'pill.new': ['New', 'جديد'],
    'pill.locked': ['Locked', 'مقفل'],
    'soon': ['Coming soon', 'قريبًا'],
    'footer': ['Made with love by Unisanda', 'صُنع بحب من Unisanda'],

    /* upcoming games */
    'up.doc': ['Upcoming Games — Unisanda', 'الألعاب القادمة — Unisanda'],
    'up.h1': ['Upcoming games', 'الألعاب القادمة'],
    'up.ring': ['Games releasing this month', 'ألعاب تصدر هذا الشهر'],
    'up.prev': ['Previous game', 'اللعبة السابقة'],
    'up.next': ['Next game', 'اللعبة التالية'],
    'up.platforms': ['Platforms', 'المنصات'],
    'up.note': ['Dates can shift by region. Posters belong to their publishers.', 'قد تختلف المواعيد حسب المنطقة. البوسترات ملك لناشريها.'],
    'up.poster': ['poster', 'بوستر'],
    'st.out': ['Out now', 'متوفرة الآن'],
    'st.today': ['Out today', 'تصدر اليوم'],
    'st.tomorrow': ['Tomorrow', 'غدًا'],

    /* upcoming games, layout test 2 */
    'nav.partners': ['Partners & collaborations', 'شركاء وتعاونات'],
    'nav.s.partners': ['Collaborations', 'التعاونات'],
    'pt.doc': ['Partners & Collaborations — Unisanda', 'شركاء وتعاونات — Unisanda'],
    'pt.intro': ['Here are the studios, publishers and PR agencies I have worked with through UNISANDA. For each one you can see examples of the coverage and collaborations we have done together.', 'هنا جمعت الاستوديوهات والناشرين ووكالات العلاقات العامة اللي تعاونت معها من خلال UNISANDA، ومع كل جهة تقدر تشوف أمثلة من التغطيات والتعاونات اللي جمعتنا.'],
    'pt.home': ['Some of the companies I have worked with', 'من الجهات اللي تعاونت معها'],
    'pt.all': ['See all collaborations', 'شوف كل التعاونات'],
    'pt.contact': ['Contact me to collaborate', 'تواصل معي للتعاون'],
    'pt.type.publisher': ['Game publisher', 'ناشر ألعاب'],
    'pt.type.studio': ['Development studio', 'استوديو تطوير'],
    'pt.type.agency': ['PR agency', 'وكالة علاقات عامة'],
    'pt.status.ongoing': ['Ongoing', 'مستمر'],
    'pt.status.past': ['Past', 'سابق'],
    'pt.kind.review': ['Game review', 'مراجعة اللعبة'],
    'pt.kind.early': ['Early coverage', 'تغطية مبكرة'],
    'pt.kind.launch': ['Launch stream', 'بث الإطلاق'],
    'pt.kind.giveaway': ['Community giveaway', 'سحب للمجتمع'],
    'pt.coverage': ['Coverage of', 'تغطية'],
    'pt.via': ['in coordination with', 'بالتنسيق مع'],
    'pt.via.only': ['In coordination with', 'بالتنسيق مع'],
    'nav.indie': ['Indie spotlight', 'إندي تحت الضوء'],
    'in.doc': ['Indie Spotlight — Unisanda', 'إندي تحت الضوء — Unisanda'],
    'in.kicker': ['A bigger spotlight for indie developers', 'مساحة أكبر لمطوري الألعاب المستقلة'],
    'in.sub': ['Indie games worth a look', 'ألعاب مستقلة تستاهل تجربتها'],
    'in.view': ['See the spotlight', 'شوف الألعاب'],
    'in.soon': ['First games coming soon', 'أول الألعاب قريبًا'],
    'in.soon.text': ['The first indie games will be added here.', 'بنضيف أول الألعاب المستقلة هنا.'],
    'in.by': ['By', 'تطوير'],
    'in.store': ['Store page', 'صفحة المتجر'],
    'in.official': ['Official page', 'الصفحة الرسمية'],
    'up2.doc': ['Upcoming Games — Unisanda', 'الألعاب القادمة — Unisanda'],
    'up2.title': ['Games of', 'ألعاب شهر'],
    'up2.note': ['Dates can shift by region. Posters belong to their publishers.', 'قد تختلف المواعيد حسب المنطقة. البوسترات ملك لناشريها.'],
    'up2.arabic.yes': ['Arabic supported', 'تدعم العربية'],
    'up2.arabic.part': ['Partial Arabic support', 'دعم جزئي للعربية'],
    'up2.months': ['Month', 'الشهر'],
    'up2.past': ['Past months', 'أشهر سابقة'],
    'up2.past.tag': ['Past month', 'شهر سابق'],
    'up2.past.text': ['is over. This is a saved list, not upcoming releases.', 'انتهى. هذي قائمة محفوظة، مو ألعاب قادمة.'],
    'up2.past.back': ['Back to', 'ارجع إلى'],
    'up2.arabic.no': ['No Arabic', 'لا تدعم العربية'],
    'up2.single': ['Single player', 'لاعب واحد'],
    'up2.multi': ['Multiplayer', 'لعب جماعي'],
    'up2.coop': ['Co-op', 'تعاوني'],
    'up2.hot': ['Most anticipated', 'الأكثر ترقبًا'],
    'up2.gamepass': ['On Game Pass', 'متوفرة في Game Pass'],

    /* free games */
    'free.doc': ['Free Games — Unisanda', 'ألعاب مجانية — Unisanda'],
    'free.h1': ['Free games', 'ألعاب مجانية'],
    'free.note': ['Offers change often. Check the store before you download. Posters belong to their publishers.', 'العروض تتغير باستمرار، تأكد من المتجر قبل التحميل. البوسترات ملك لناشريها.'],
    'free.left': ['Scroll left', 'تمرير لليسار'],
    'live.title': ['Free for a limited time', 'مجانية لفترة محدودة'],
    'live.sub': ['Claim them before the timer runs out', 'احصل عليها قبل انتهاء الوقت'],
    'live.updated': ['Updated', 'آخر تحديث'],
    'live.keep': ['Free to keep', 'مجانية للأبد'],
    'live.timed': ['Free to play', 'مجانية للتجربة'],
    'live.free': ['Free', 'مجانًا'],
    'live.ends': ['Ends in', 'تنتهي بعد'],
    'live.until': ['Until', 'حتى'],
    'live.noend': ['No end date', 'بدون تاريخ انتهاء'],
    'live.soon': ['Ending soon', 'تنتهي قريبًا'],
    'live.empty': ['No limited-time free games right now. Check back soon.', 'لا توجد ألعاب مجانية مؤقتة حاليًا. ارجع لاحقًا.'],
    'live.waiting': ['Live deals will show up here once the feed is connected.', 'ستظهر العروض المباشرة هنا بعد ربط مصدر البيانات.'],
    'live.claim': ['Claim', 'احصل عليها'],
    'live.data': ['Data:', 'البيانات من'],
    'live.more': ['Show more', 'عرض المزيد'],
    'live.less': ['Show less', 'عرض أقل'],
    'free.right': ['Scroll right', 'تمرير لليمين'],

    /* accounts */
    'acc.doc': ['Accounts Worth Following — Unisanda', 'حسابات تستحق المتابعة — Unisanda'],
    'acc.kicker': ['Creators I recommend', 'حسابات أنصح بها'],
    'acc.h1': ['Accounts worth following', 'حسابات تستحق المتابعة'],
    'acc.follow': ['Follow on X', 'تابع على X'],
    'acc.followers': ['followers', 'متابع'],
    'acc.verified': ['Verified account', 'حساب موثّق'],
    'acc.avatar': ['Profile picture of', 'صورة حساب'],
    'acc.note': ['Profiles update automatically from X.', 'تتحدّث الحسابات تلقائيًا من X.'],
    'acc.empty': ['Accounts will show up here soon.', 'ستظهر الحسابات هنا قريبًا.'],
    'acc.tabs': ['Platform', 'المنصة'],
    'acc.note.tt': ['Profiles update automatically from TikTok.', 'تتحدّث الحسابات تلقائيًا من TikTok.'],
    'acc.posts': ['posts', 'منشور'],
    'acc.following': ['following', 'يتابع'],
    'acc.likes': ['likes', 'إعجاب'],
    'acc.ig.follow': ['Follow on Instagram', 'تابع على Instagram'],
    'acc.tt.follow': ['Follow on TikTok', 'تابع على TikTok'],
    'acc.ig.view': ['View profile', 'عرض الحساب'],

    /* useful apps */
    'apps.doc': ['Useful Apps — Unisanda', 'برامج مفيدة — Unisanda'],
    'apps.kicker': ['Hand-picked tools', 'أدوات مختارة'],
    'apps.h1': ['Useful apps', 'برامج مفيدة'],
    'apps.search': ['Search apps', 'ابحث عن برنامج'],
    'apps.all': ['All', 'الكل'],
    'apps.filter': ['Filter by category', 'تصفية حسب القسم'],
    'apps.empty': ['No apps match that search.', 'لا توجد برامج تطابق بحثك.'],
    'apps.more': ['more', 'المزيد'],
    'apps.less': ['Show less', 'عرض أقل'],
    'apps.note': ["Every link goes to the app's official site or project page. Always download from there.", 'كل رابط يأخذك إلى الموقع الرسمي للبرنامج أو صفحة مشروعه، فحمّل منه دائمًا.']
  };

  // Arabic noun forms for counts: [1, 2, 3–10, 11+]
  var NOUNS = {
    game: { en: ['game', 'games'], ar: ['لعبة واحدة', 'لعبتان', 'ألعاب', 'لعبة'] },
    app: { en: ['app', 'apps'], ar: ['برنامج واحد', 'برنامجان', 'برامج', 'برنامجًا'] },
    group: { en: ['group', 'groups'], ar: ['قسم واحد', 'قسمان', 'أقسام', 'قسمًا'] },
    day: { en: ['day', 'days'], ar: ['يوم واحد', 'يومين', 'أيام', 'يومًا'] },
    hour: { en: ['hour', 'hours'], ar: ['ساعة واحدة', 'ساعتين', 'ساعات', 'ساعة'] },
    minute: { en: ['minute', 'minutes'], ar: ['دقيقة واحدة', 'دقيقتين', 'دقائق', 'دقيقة'] }
  };

  var listeners = [];

  function lang() { return root.lang === 'ar' ? 'ar' : 'en'; }
  function isAr() { return lang() === 'ar'; }

  function t(key) {
    var e = S[key];
    if (!e) return key;
    return isAr() ? e[1] : e[0];
  }

  // "5 games" / "5 ألعاب", "2 days" / "يومين"
  function count(n, noun) {
    var f = NOUNS[noun];
    if (!f) return String(n);
    if (!isAr()) return n + ' ' + (n === 1 ? f.en[0] : f.en[1]);
    var m = n % 100;
    if (n === 1) return f.ar[0];
    if (n === 2) return f.ar[1];
    if (m >= 3 && m <= 10) return n + ' ' + f.ar[2];
    return n + ' ' + f.ar[3];
  }

  // pick obj.field or obj.field_ar
  function pick(obj, field) {
    if (isAr() && obj[field + '_ar'] != null) return obj[field + '_ar'];
    return obj[field];
  }

  var fmtCache = {};
  function fmtDate(date, opts) {
    var loc = isAr() ? 'ar-u-ca-gregory-nu-latn' : 'en-GB';
    var k = loc + JSON.stringify(opts);
    if (!fmtCache[k]) fmtCache[k] = new Intl.DateTimeFormat(loc, opts);
    return fmtCache[k].format(date);
  }

  function apply() {
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      el.textContent = t(el.getAttribute('data-i18n'));
    });
    document.querySelectorAll('[data-i18n-attr]').forEach(function (el) {
      el.getAttribute('data-i18n-attr').split(';').forEach(function (pair) {
        var p = pair.split(':');
        if (p.length === 2) el.setAttribute(p[0].trim(), t(p[1].trim()));
      });
    });
  }

  /* ---------- the switch ---------- */

  var sw = document.createElement('div');
  sw.className = 'lang-switch';
  sw.setAttribute('role', 'group');
  sw.setAttribute('data-i18n-attr', 'aria-label:lang.label');
  sw.innerHTML =
    '<span class="lang-thumb" aria-hidden="true"></span>' +
    '<button type="button" data-lang="en" lang="en" aria-label="English">EN</button>' +
    '<button type="button" data-lang="ar" lang="ar" aria-label="العربية">ع</button>';

  function syncSwitch() {
    var l = lang();
    sw.dataset.active = l;
    sw.querySelectorAll('button').forEach(function (b) {
      b.setAttribute('aria-pressed', b.dataset.lang === l ? 'true' : 'false');
    });
  }

  sw.addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (b) setLang(b.dataset.lang);
  });

  function setLang(l) {
    l = l === 'ar' ? 'ar' : 'en';
    if (l === lang() && sw.dataset.active === l) return;
    root.lang = l;
    root.dir = l === 'ar' ? 'rtl' : 'ltr';
    try { localStorage.setItem(KEY, l); } catch (e) {}
    root.classList.add('lang-swap');
    apply();
    syncSwitch();
    listeners.forEach(function (fn) { fn(l); });
    setTimeout(function () { root.classList.remove('lang-swap'); }, 500);
  }

  // A page's own listeners end when the visitor moves to another page;
  // the top bar passes keep = true.
  function onChange(fn, keep) {
    listeners.push(fn);
    if (!keep && window.UniPage) {
      window.UniPage.onLeave(function () { listeners = listeners.filter(function (f) { return f !== fn; }); });
    }
  }

  var theme = document.getElementById('themeToggle');
  if (theme && theme.parentNode) theme.parentNode.insertBefore(sw, theme);
  else document.body.appendChild(sw);

  apply();
  syncSwitch();

  window.UniI18n = { lang: lang, isAr: isAr, t: t, count: count, pick: pick, fmtDate: fmtDate, setLang: setLang, onChange: onChange, apply: apply };
})();
