/*
  Community vote page. Categories and options come from polls.js.

  A visitor picks one option per category (or writes another game) and
  presses Vote. The vote is sent to the Google Apps Script in
  polls.js → endpoint, which adds it to a Google Sheet. The choice is also
  remembered on the visitor's device, with a random voter id, so the page
  shows what they voted for and lets them change it: the script replaces
  that voter's earlier vote in the same category instead of adding one.
*/
(function () {
  'use strict';

  var page = window.UniPage;
  var I = window.UniI18n || {
    t: function (k) { return k; }, isAr: function () { return false; }, onChange: function () {}
  };
  var cfg = window.UNI_VOTE || { sections: [] };
  // sections of the page, each with its categories; a plain `categories`
  // list (no sections) still works as one untitled section
  var sections = cfg.sections && cfg.sections.length ? cfg.sections : [{ categories: cfg.categories || [] }];
  var cats = [];                      // every category, in page order
  sections.forEach(function (s) { (s.categories || []).forEach(function (c) { cats.push(c); }); });
  var root = document.getElementById('voteCats');
  var MAX = 60;                       // longest written answer
  // Votes made while the page was a preview were never sent, so they are kept
  // under their own name: once voting is live, everyone starts fresh.
  var KEY = (cfg.endpoint ? 'uni-votes-live-' : 'uni-vote-') + (cfg.id || 'vote');

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function txt(v) { return v && typeof v === 'object' ? (I.isAr() ? v.ar : v.en) || v.en || v.ar || '' : v || ''; }

  /* ---------- what this device has voted ---------- */

  var store = { voter: '', votes: {} };
  try {
    var saved = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (saved && saved.votes) store = saved;
  } catch (e) {}
  if (!store.voter) {
    store.voter = 'v' + Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) {} }

  /* ---------- open / closed / preview ---------- */

  function closed() {
    if (cfg.open === false) return true;
    return !!end && Date.now() >= end;
  }
  var end = window.UniNav.voteEnd(cfg);   // 0 = no last day set

  // "Voting ends Sat 2 January · 7 days left"
  function dueText() {
    var p = String(cfg.closes).split('-');
    var day = I.fmtDate(new Date(+p[0], +p[1] - 1, +p[2]), { weekday: 'long', day: 'numeric', month: 'long' });
    var mins = Math.max(1, Math.ceil((end - Date.now()) / 60000));
    var left = mins >= 2880 ? I.count(Math.floor(mins / 1440), 'day')
      : mins >= 120 ? I.count(Math.floor(mins / 60), 'hour') : I.count(mins, 'minute');
    return { day: I.t('vt.due').replace('{d}', day), left: I.t('vt.left').replace('{n}', left), soon: mins < 2880 };
  }
  function due() {
    var el = document.getElementById('voteDue');
    el.hidden = !end || closed();
    if (el.hidden) return;
    var d = dueText();
    el.innerHTML = '<span>' + esc(d.day) + '</span><b>' + esc(d.left) + '</b>';
    el.classList.toggle('is-soon', d.soon);
  }
  // keep the time left right, and close the page at the moment voting ends
  if (end && !closed()) {
    var clock = setInterval(function () {
      if (closed()) { clearInterval(clock); draw(); } else due();
    }, 30000);
    page.onLeave(function () { clearInterval(clock); });
  }
  var preview = !cfg.endpoint;

  /* ---------- options ---------- */

  // what is shown, and what is written to the Sheet (always the same text
  // whatever language the visitor uses)
  function optLabel(o, k) {
    if (typeof o === 'string') return o;
    if (o.placeholder && !o.name) return I.t('vt.nominee') + ' ' + (k + 1);
    return (I.isAr() && o.name_ar) || o.name || '';
  }
  function optValue(o, k) {
    if (typeof o === 'string') return o;
    return o.name || 'Nominee ' + (k + 1);
  }

  /* ---------- sending ---------- */

  function send(cat, vote, honeypot) {
    if (preview) return new Promise(function (ok) { setTimeout(ok, 350); });
    var ctrl = 'AbortController' in window ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, 15000);
    // text/plain + no-cors: a plain cross-site POST that Apps Script accepts
    // without a preflight. The reply can't be read, so no error = sent.
    return fetch(cfg.endpoint, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({
        poll: cfg.id || 'vote',
        category: cat.id,
        choice: vote.choice,
        custom: !!vote.custom,
        lang: I.isAr() ? 'ar' : 'en',
        voter: store.voter,
        website: honeypot || ''
      }),
      signal: ctrl ? ctrl.signal : undefined
    }).then(function () { clearTimeout(timer); }, function (err) { clearTimeout(timer); throw err; });
  }

  /* ---------- drawing ---------- */

  var editing = {};      // category id -> true while changing a vote
  var draft = {};        // category id -> { k, text } picked but not sent yet

  function votedLabel(cat, v) {
    var o = !v.custom && v.k != null ? cat.options[v.k] : null;
    // the option's label (it may be translated), as long as that slot still
    // holds the game the vote was cast for
    if (o && optValue(o, v.k) === v.choice) return optLabel(o, v.k);
    return v.choice;
  }

  function drawCat(cat, n) {
    var sec = document.createElement('section');
    sec.className = 'vt-cat';
    sec.setAttribute('data-cat', cat.id);
    sec.style.setProperty('--i', n % 6);
    var v = store.votes[cat.id];
    var isClosed = closed();
    var hid = 'vt-h-' + cat.id;
    var head = '<h3 class="vt-cat-title" id="' + hid + '"><span class="vt-num">' + (n + 1) + '</span>' + esc(txt(cat.title)) + '</h3>';

    // already voted: show the choice
    if (v && !editing[cat.id]) {
      sec.classList.add('is-voted');
      sec.innerHTML = head +
        '<div class="vt-done">' +
          '<svg aria-hidden="true"><use href="#i-check"/></svg>' +
          '<span class="vt-done-text"><span>' + esc(I.t('vt.yours')) + '</span><b dir="auto">' + esc(votedLabel(cat, v)) + '</b></span>' +
          (isClosed ? '' : '<button type="button" class="vt-change">' + esc(I.t('vt.change')) + '</button>') +
        '</div>';
      var ch = sec.querySelector('.vt-change');
      if (ch) ch.addEventListener('click', function () {
        editing[cat.id] = true;
        draft[cat.id] = v.custom ? { k: 'other', text: v.choice } : { k: v.k, text: '' };
        redraw(cat.id);
      });
      return sec;
    }

    var d = draft[cat.id] || { k: null, text: '' };
    var name = 'vt-' + cat.id;
    var opts = cat.options.map(function (o, k) {
      var cover = typeof o === 'object' && o.cover
        ? '<span class="vt-opt-cover"><img src="' + esc(o.cover) + '" alt="" loading="lazy" decoding="async"></span>' : '';
      return '<label class="vt-opt' + (cover ? ' has-cover' : '') + '">' +
        '<input type="radio" name="' + name + '" value="' + k + '"' + (d.k === k ? ' checked' : '') + (isClosed ? ' disabled' : '') + '>' +
        cover +
        '<span class="vt-opt-name" dir="auto">' + esc(optLabel(o, k)) +
          (typeof o === 'object' && o.from ? '<small class="vt-opt-from">' + esc(o.from) + '</small>' : '') + '</span>' +
        (typeof o === 'object' && o.placeholder ? '<span class="vt-tag">' + esc(I.t('mg.placeholder')) + '</span>' : '') +
        '<span class="vt-dot" aria-hidden="true"></span>' +
      '</label>';
    }).join('');

    var other = cat.other
      ? '<label class="vt-opt vt-opt--other">' +
          '<input type="radio" name="' + name + '" value="other"' + (d.k === 'other' ? ' checked' : '') + (isClosed ? ' disabled' : '') + '>' +
          '<span class="vt-opt-name">' + esc(txt(cat.otherLabel) || I.t('vt.other')) + '</span>' +
          '<input class="vt-text" type="text" maxlength="' + MAX + '" dir="auto" autocomplete="off" enterkeyhint="done" ' +
            'placeholder="' + esc(I.t('vt.other.ph')) + '" aria-label="' + esc((txt(cat.otherLabel) || I.t('vt.other')) + ': ' + I.t('vt.other.ph')) + '" value="' + esc(d.text || '') + '"' + (isClosed ? ' disabled' : '') + '>' +
          '<span class="vt-dot" aria-hidden="true"></span>' +
        '</label>'
      : '';

    sec.innerHTML = head +
      '<form class="vt-form" novalidate>' +
        '<div class="vt-options" role="radiogroup" aria-labelledby="' + hid + '">' + opts + other + '</div>' +
        // bots fill every field; people never see this one
        '<input class="vt-hp" type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">' +
        '<p class="vt-err" role="alert" hidden></p>' +
        (isClosed ? '' :
        '<div class="vt-actions">' +
          '<button type="submit" class="vt-submit" disabled>' + esc(I.t('vt.submit')) + '</button>' +
          (editing[cat.id] ? '<button type="button" class="vt-cancel">' + esc(I.t('vt.cancel')) + '</button>' : '') +
        '</div>') +
      '</form>';

    var form = sec.querySelector('form');
    var text = sec.querySelector('.vt-text');
    var submit = sec.querySelector('.vt-submit');
    var err = sec.querySelector('.vt-err');

    function picked() {
      var r = form.querySelector('input[type="radio"]:checked');
      if (!r) return null;
      if (r.value === 'other') {
        var t = text.value.replace(/\s+/g, ' ').trim();
        return t ? { choice: t, custom: true } : null;
      }
      var k = +r.value;
      return { choice: optValue(cat.options[k], k), custom: false, k: k };
    }
    function sync() {
      var r = form.querySelector('input[type="radio"]:checked');
      draft[cat.id] = { k: r ? (r.value === 'other' ? 'other' : +r.value) : null, text: text ? text.value : '' };
      if (submit) submit.disabled = !picked();
      err.hidden = true;
    }
    form.addEventListener('change', sync);
    if (text) {
      // typing in the box picks "another game"
      text.addEventListener('input', function () {
        form.querySelector('input[value="other"]').checked = true;
        sync();
      });
      text.addEventListener('focus', function () {
        form.querySelector('input[value="other"]').checked = true;
        sync();
      });
    }
    var cancel = sec.querySelector('.vt-cancel');
    if (cancel) cancel.addEventListener('click', function () {
      delete editing[cat.id]; delete draft[cat.id]; redraw(cat.id);
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var vote = picked();
      if (closed()) { draw(); return; }      // voting ended while the page was open
      if (!vote || !submit || submit.disabled) return;
      submit.disabled = true;
      submit.textContent = I.t('vt.sending');
      // the small one-colour loader next to "Sending…"
      if (window.UniLoader) submit.insertBefore(UniLoader.make({ size: 'sm', decorative: true }), submit.firstChild);
      sec.classList.add('is-sending');
      send(cat, vote, form.querySelector('.vt-hp').value).then(function () {
        store.votes[cat.id] = vote;
        save();
        delete editing[cat.id]; delete draft[cat.id];
        redraw(cat.id, true);
        progress();
      }, function () {
        sec.classList.remove('is-sending');
        submit.disabled = false;
        submit.textContent = I.t('vt.submit');
        err.textContent = I.t('vt.error');
        err.hidden = false;
      });
    });

    if (submit) submit.disabled = !picked();
    return sec;
  }

  function redraw(id, justVoted) {
    var k = -1;
    cats.forEach(function (c, n) { if (c.id === id) k = n; });
    var old = root.querySelector('.vt-cat[data-cat="' + id + '"]');
    var fresh = drawCat(cats[k], k);
    fresh.style.animation = 'none';
    old.parentNode.replaceChild(fresh, old);
    if (justVoted) {
      fresh.classList.add('just-voted');
      var b = fresh.querySelector('.vt-change');
      if (b) b.focus({ preventScroll: true });
    } else {
      var first = fresh.querySelector('input:checked, input');
      if (first) first.focus({ preventScroll: true });
    }
  }

  function votedIn(list) { return list.filter(function (c) { return store.votes[c.id]; }).length; }

  function progress() {
    if (page.left) return;           // a vote that arrived after moving to another page
    var total = cats.length;
    var n = votedIn(cats);
    // how many are done in each section, on its heading and its jump button
    sections.forEach(function (s, k) {
      var list = s.categories || [];
      var txtN = votedIn(list) + '/' + list.length;
      var all = list.length > 0 && votedIn(list) === list.length;
      ['vt-sec-count-' + k, 'vt-jump-count-' + k].forEach(function (id) {
        var e = document.getElementById(id);
        if (e) { e.textContent = txtN; e.classList.toggle('is-done', all); }
      });
    });
    var el = document.getElementById('voteProgress');
    var done = total > 0 && n === total;
    el.textContent = done ? I.t('vt.thanks') : I.t('vt.count').replace('{n}', n).replace('{m}', total);
    el.classList.toggle('is-done', done);
    document.getElementById('voteBar').style.setProperty('--p', total ? n / total : 0);
  }

  function draw() {
    document.getElementById('voteTitle').textContent = txt(cfg.title) || I.t('nav.vote');
    var sub = document.getElementById('voteSub');
    sub.textContent = txt(cfg.subtitle) || I.t('vt.kicker');
    var banner = document.getElementById('voteBanner');
    var isClosed = closed();
    banner.hidden = !(isClosed || preview);
    banner.textContent = isClosed ? I.t('vt.closed') : I.t('vt.preview');
    banner.classList.toggle('is-closed', isClosed);
    document.getElementById('voteNote').hidden = isClosed;
    document.getElementById('voteEnd').hidden = isClosed;
    due();
    root.innerHTML = '';
    var jump = document.getElementById('voteJump');
    jump.innerHTML = '';
    var titled = sections.filter(function (s) { return txt(s.title); }).length;
    jump.hidden = titled < 2;
    var n = 0;
    sections.forEach(function (s, k) {
      var wrap = document.createElement('section');
      wrap.className = 'vt-sec';
      wrap.id = 'sec-' + (k + 1);
      var title = txt(s.title);
      if (title) {
        wrap.setAttribute('aria-labelledby', 'vt-sec-h-' + k);
        wrap.innerHTML =
          '<h2 class="vt-sec-title" id="vt-sec-h-' + k + '">' +
            '<span class="vt-sec-part">' + esc(I.t('vt.part') + ' ' + (k + 1)) + '</span>' +
            '<span class="vt-sec-name">' + esc(title) + '</span>' +
            '<span class="vt-sec-count" id="vt-sec-count-' + k + '"></span>' +
          '</h2>';
        var a = document.createElement('a');
        a.className = 'vt-jump-btn';
        a.href = '#sec-' + (k + 1);
        a.innerHTML = '<span>' + esc(title) + '</span><b id="vt-jump-count-' + k + '"></b>';
        jump.appendChild(a);
      }
      var grid = document.createElement('div');
      grid.className = 'vt-cats';
      grid.setAttribute('data-n', (s.categories || []).length);
      (s.categories || []).forEach(function (c) { grid.appendChild(drawCat(c, n++)); });
      wrap.appendChild(grid);
      root.appendChild(wrap);
    });
    progress();
  }

  draw();
  I.onChange(draw);
})();
