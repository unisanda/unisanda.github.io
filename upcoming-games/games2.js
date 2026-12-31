(function () {
  'use strict';

  var data = window.UPCOMING2 || { games: [] };
  var I = window.UniI18n || {
    t: function (k) { return k; }, isAr: function () { return false; }, onChange: function () {},
    fmtDate: function (d, o) { return d.toLocaleDateString('en-GB', o); }
  };
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  var grid = document.getElementById('grid');
  var title = document.getElementById('up2-title');
  var hero = document.getElementById('heroArt');
  var page = window.UniPage;

  var PLATFORM = {
    switch: ['p-switch', 'Nintendo Switch'],
    xbox: ['p-xbox', 'Xbox'],
    pc: ['p-pc', 'PC'],
    ps: ['p-ps', 'PlayStation'],
    mac: ['p-mac', 'Mac'],
    ios: ['p-mac', 'iOS'],
    android: ['p-android', 'Android'],
    youtube: ['p-youtube', 'YouTube']
  };
  // as in the posts: one person = single player, two people = co-op,
  // a group of three = multiplayer
  var PLAYERS = { single: 'pl-single', coop: 'pl-multi', multi: 'pl-group' };
  function players(g) {
    var out = [];
    (g.players && g.players.length ? g.players : ['single']).forEach(function (p) {
      var sym = PLAYERS[p] || 'pl-single';
      if (out.indexOf(sym) === -1) out.push(sym);
    });
    return out;
  }

  // same order as the social posts, whatever order the data uses
  var ORDER = ['mac', 'ios', 'switch', 'xbox', 'pc', 'ps', 'android', 'youtube'];
  function platformOrder(list) {
    return (list || []).slice().sort(function (a, b) { return ORDER.indexOf(a) - ORDER.indexOf(b); });
  }

  function arabicKey(g) { return 'up2.arabic.' + (g.arabic === 'partial' ? 'part' : g.arabic ? 'yes' : 'no'); }
  function parse(s) { var p = s.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  /* ---------- hand-picked games + this month's top Steam games ---------- */

  function key(t) { return String(t).toLowerCase().replace(/[™®©]/g, '').replace(/[^a-z0-9]+/g, ''); }
  function appidOf(url) { var m = /store\.steampowered\.com\/app\/(\d+)/.exec(url || ''); return m ? +m[1] : null; }

  // steam.json is refreshed every hour by a GitHub Action. Hand-picked
  // entries in games.js win when both have the same game (their badges
  // were set by hand); Steam fills in the rest of the month.
  function merge(feed, month) {
    // Game Pass for hand-picked games comes from the feed's check
    var gp = {};
    ((feed && feed.gamePassTitles) || []).forEach(function (t) { gp[key(t)] = 1; });
    var list = data.games.filter(function (g) { return g.date.slice(0, 7) === month; })
      .map(function (g) {
        var c = {};
        for (var k in g) c[k] = g[k];
        if (c.gamePass == null) c.gamePass = !!gp[key(g.title)];
        return c;
      });
    var ids = {}, names = {};
    list.forEach(function (g) { var id = appidOf(g.url); if (id) ids[id] = 1; names[key(g.title)] = 1; });
    ((feed && feed.games) || []).forEach(function (g) {
      if (g.date.slice(0, 7) !== month || ids[g.appid] || names[key(g.title)]) return;
      if ((data.hide || []).indexOf(g.appid) !== -1) return;
      list.push(g);
    });
    // day 1 → 30, then name for games on the same day
    list.sort(function (a, b) {
      return a.date < b.date ? -1 : a.date > b.date ? 1 : a.title.localeCompare(b.title);
    });
    return { month: month, games: list };
  }

  /* ---------- which month ---------- */

  var now = new Date();
  var thisMonth = now.getFullYear() + '-' + String(now.getMonth() + 1).padStart(2, '0');
  var heroes = data.heroes || {};
  var feedData = null;
  // every month with games: the ones to come (with this one), and the past ones
  function allMonths() {
    var seen = {};
    data.games.concat((feedData && feedData.games) || []).forEach(function (g) { seen[g.date.slice(0, 7)] = 1; });
    ((feedData && feedData.past) || []).forEach(function (m) { seen[m] = 1; });
    return Object.keys(seen).sort();
  }
  function isPast(m) { return m < thisMonth; }
  function months() { return allMonths().filter(function (m) { return !isPast(m); }); }
  function pastMonths() { return allMonths().filter(isPast).reverse(); }   // latest first
  var month = data.month >= thisMonth ? data.month : thisMonth;

  // the artwork is in games.js, so it can show at once instead of leaving an
  // empty frame while the Steam list loads
  if (heroes[month]) { hero.src = heroes[month]; hero.hidden = false; }

  // while steam.json is on its way: the loader above the grid and ghost
  // cards where the posters will be (only if the wait is noticeable)
  var wait = window.UniLoader
    ? UniLoader.show(grid, {
        place: 'before', size: 'lg',
        onShow: function () {
          UniLoader.ghosts(6).forEach(function (g) {
            var li = document.createElement('li');
            li.className = 'g2 g2--ghost';
            li.appendChild(g);
            grid.appendChild(li);
          });
        }
      })
    : { done: function () {} };

  var started = false;
  function go(feed) {
    if (started) return;
    started = true;
    wait.done();
    feedData = feed;
    var list = months();
    if (list.length && list.indexOf(month) === -1) month = home = list[0];
    show();
  }

  // A past month's Steam games were saved in past/YYYY-MM.json when it ended
  // (scripts/update-feeds.mjs). The file is fetched only if a visitor opens
  // that month.
  var saved = {};
  function feedOf(m) {
    if (!isPast(m)) return Promise.resolve(feedData);
    if (!saved[m]) {
      saved[m] = fetch('past/' + m + '.json').then(function (r) {
        if (r.ok) return r.json();
        if (r.status === 404) return null;
        throw new Error(r.status);
      }).catch(function () { delete saved[m]; return null; });
    }
    return saved[m];
  }

  var tabs = document.getElementById('months');
  var pastBox = document.getElementById('pastMonths');
  var pastNote = document.getElementById('pastNote');
  var pastTag = document.getElementById('pastTag');   // on the artwork
  var home = month;                  // the month "Back to …" returns to
  var pastOpen = false;
  var texts = function () {};
  function show() {
    var m = month;
    drawTabs();
    return feedOf(m).then(function (feed) {
      if (m !== month || (page && page.left)) return;   // another month was chosen meanwhile
      grid.innerHTML = '';
      build(merge(feed, m).games);
    });
  }
  function choose(m) {
    if (m === month) return;
    month = m;
    if (!isPast(m)) { home = m; pastOpen = false; }
    show();
    var on = document.querySelector('.up2 .up2-month[aria-pressed="true"]');
    if (on) on.focus({ preventScroll: true });
  }
  function monthButton(m, opts) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'up2-month';
    b.setAttribute('aria-pressed', m === month ? 'true' : 'false');
    b.textContent = I.fmtDate(parse(m + '-01'), opts);
    b.addEventListener('click', function () { choose(m); });
    return b;
  }
  function drawTabs() {
    var next = months(), past = pastMonths();
    tabs.hidden = next.length < 2 && !past.length;
    tabs.innerHTML = '';
    next.forEach(function (m) { tabs.appendChild(monthButton(m, { month: 'long' })); });

    // "Past months" opens the list of months that are over
    if (past.length) {
      var t = document.createElement('button');
      t.type = 'button';
      t.className = 'up2-month up2-past-toggle';
      t.setAttribute('aria-expanded', pastOpen ? 'true' : 'false');
      t.setAttribute('aria-controls', 'pastMonths');
      t.innerHTML = '<span></span><svg aria-hidden="true"><use href="#px-n-chev-down"/></svg>';
      t.firstChild.textContent = I.t('up2.past');
      t.addEventListener('click', function () {
        pastOpen = !pastOpen;
        t.setAttribute('aria-expanded', pastOpen ? 'true' : 'false');
        pastBox.hidden = !pastOpen;
      });
      tabs.appendChild(t);
    }
    pastBox.innerHTML = '';
    pastBox.hidden = !past.length || !pastOpen;
    past.forEach(function (m) { pastBox.appendChild(monthButton(m, { month: 'long', year: 'numeric' })); });

    // a past month says so, right above its games
    pastNote.innerHTML = '';
    pastNote.hidden = pastTag.hidden = !isPast(month);
    grid.classList.toggle('is-past', isPast(month));
    if (isPast(month)) {
      var tag = document.createElement('strong'), text = document.createElement('span'), back = document.createElement('button');
      tag.textContent = I.t('up2.past.tag');
      text.textContent = I.fmtDate(parse(month + '-01'), { month: 'long', year: 'numeric' }) + ' ' + I.t('up2.past.text');
      back.type = 'button';
      back.className = 'up2-back';
      back.textContent = I.t('up2.past.back') + ' ' + I.fmtDate(parse(home + '-01'), { month: 'long' });
      back.addEventListener('click', function () { choose(home); });
      pastNote.append(tag, text, back);
    }
  }
  fetch('steam.json', { cache: 'no-cache' })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(go, function () { go(null); });
  setTimeout(function () { go(null); }, 4000);

  function build(games) {
  var cards = games.map(function (g, i) {
    var li = document.createElement('li');
    li.className = 'g2';
    li.style.setProperty('--i', i);
    var tag = g.url ? 'a' : 'div';
    var link = g.url ? ' href="' + esc(g.url) + '" target="_blank" rel="noopener"' : '';
    li.innerHTML =
      '<p class="g2-date"><span class="g2-day"></span><span class="g2-bar" aria-hidden="true"></span><span class="g2-month"></span></p>' +
      '<' + tag + ' class="g2-card"' + link + '>' +
        '<span class="g2-poster">' +
          '<img src="' + esc(g.poster) + '" alt="" loading="lazy" decoding="async">' +
          '<span class="g2-badges">' +
            // events (award shows) have no language or player badges
            (g.event ? '' :
            '<span class="g2-ar ' + (g.arabic === 'partial' ? 'is-part' : g.arabic ? 'is-yes' : 'is-no') + '" aria-hidden="true">ع</span>' +
            '<span class="g2-players">' + players(g).map(function (sym) {
              return '<svg class="g2-pl" aria-hidden="true"><use href="#' + sym + '"/></svg>';
            }).join('') + '</span>') +
            (g.gamePass ? '<span class="g2-gp"><svg aria-hidden="true"><use href="#p-xbox"/></svg></span>' : '') +
            (g.dlc ? '<span class="g2-dlc">DLC</span>' : '') +
            (g.tag ? '<span class="g2-dlc">' + esc(g.tag) + '</span>' : '') +
          '</span>' +
        '</span>' +
        '<span class="g2-platforms">' + platformOrder(g.platforms).map(function (p) {
          var info = PLATFORM[p];
          return info ? '<svg class="g2-plat" role="img" aria-label="' + info[1] + '"><use href="#' + info[0] + '"/></svg>' : '';
        }).join('') + '</span>' +
      '</' + tag + '>' +
      (g.hot ? '<span class="g2-hot" aria-hidden="true">🔥</span>' : '');
    li._g = g;
    bindTilt(li.querySelector('.g2-card'));
    grid.appendChild(li);
    return li;
  });

  texts = function () {
    var p = month.split('-');
    var first = new Date(+p[0], +p[1] - 1, 1);
    title.textContent = I.t('up2.title') + ' ' + I.fmtDate(first, { month: 'long', year: 'numeric' }) + (isPast(month) ? ' (' + I.t('up2.past.tag') + ')' : '');
    // the round artwork is made by hand; a month without one shows the title
    // as text until an artwork is added to games.js
    var hasArt = !!heroes[month];
    hero.hidden = !hasArt;
    title.classList.toggle('visually-hidden', hasArt);
    title.classList.toggle('up2-title', !hasArt);
    if (hasArt) { hero.src = heroes[month]; hero.alt = title.textContent; }
    cards.forEach(function (li) {
      var g = li._g;
      var d = parse(g.date);
      li.querySelector('.g2-day').textContent = String(d.getDate()).padStart(2, '0');
      li.querySelector('.g2-month').textContent = I.isAr()
        ? I.fmtDate(d, { month: 'long' })
        : I.fmtDate(d, { month: 'short' }).replace('.', '').toUpperCase();
      var ar = li.querySelector('.g2-ar');
      if (ar) ar.title = I.t(arabicKey(g));
      var gpEl = li.querySelector('.g2-gp');
      if (gpEl) gpEl.title = I.t('up2.gamepass');
      var hot = li.querySelector('.g2-hot');
      if (hot) hot.title = I.t('up2.hot');
      var card = li.querySelector('.g2-card');
      card.setAttribute('aria-label', g.title + ', ' + I.fmtDate(d, { day: 'numeric', month: 'long' }) + ', ' +
        (g.platforms || []).map(function (p) { return (PLATFORM[p] || [0, p])[1]; }).join(', ') +
        (g.event ? '' : ', ' + I.t(arabicKey(g))) +
        (g.gamePass ? ', ' + I.t('up2.gamepass') : ''));
    });
  };

  /* ---------- gentle tilt under the mouse, like the other pages ---------- */

  function bindTilt(card) {
    card.addEventListener('pointermove', function (e) {
      if (e.pointerType !== 'mouse' || reduceMotion.matches) return;
      var r = card.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      card.style.setProperty('--ry', ((x - 0.5) * 10).toFixed(2) + 'deg');
      card.style.setProperty('--rx', ((0.5 - y) * 10).toFixed(2) + 'deg');
      card.style.setProperty('--mx', (x * 100).toFixed(1) + '%');
      card.style.setProperty('--my', (y * 100).toFixed(1) + '%');
      card.classList.add('is-hover');
    });
    card.addEventListener('pointerleave', function () {
      card.style.setProperty('--rx', '0deg');
      card.style.setProperty('--ry', '0deg');
      card.classList.remove('is-hover');
    });
  }

  texts();
  }

  I.onChange(function () { texts(); drawTabs(); });
})();
