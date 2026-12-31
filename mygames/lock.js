/*
  The private page: asks for the password and decrypts content.json in the
  visitor's browser. Without the password there is nothing to read here: the
  file holds only encrypted text. To edit the page, see
  scripts/mygames-lock.mjs.
*/
(function () {
  'use strict';

  var page = window.UniPage;
  var I = window.UniI18n;
  var KEY = 'uni-mygames';           // the password, only if the visitor asks to be remembered
  var form = document.getElementById('lockForm');
  var input = document.getElementById('lockInput');
  var keep = document.getElementById('lockKeep');
  var button = document.getElementById('lockGo');
  var note = document.getElementById('lockNote');
  var gate = document.getElementById('lockGate');
  var room = document.getElementById('lockRoom');

  function bytes(s) { return Uint8Array.from(atob(s), function (c) { return c.charCodeAt(0); }); }

  function open(password) {
    return fetch('content.json', { cache: 'no-cache' }).then(function (r) {
      if (!r.ok) throw new Error('net');
      return r.json();
    }).then(function (c) {
      return crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveKey'])
        .then(function (base) {
          return crypto.subtle.deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt: bytes(c.salt), iterations: c.rounds }, base, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
        })
        .then(function (key) { return crypto.subtle.decrypt({ name: 'AES-GCM', iv: bytes(c.iv) }, key, bytes(c.data)); });
    }).then(function (plain) { return JSON.parse(new TextDecoder().decode(plain)); });
  }

  function texts() {
    var ar = I.isAr();
    room.querySelectorAll('[data-en]').forEach(function (el) { el.textContent = el.getAttribute(ar ? 'data-ar' : 'data-en'); });
    room.querySelectorAll('[data-alt-en]').forEach(function (el) { el.alt = el.getAttribute(ar ? 'data-alt-ar' : 'data-alt-en'); });
  }

  function show(p) {
    if (page.left) return;
    var style = document.createElement('style');
    style.textContent = p.css;
    var box = document.createElement('div');
    box.innerHTML = p.html.replace(/src="([^":]+)"/g, function (m, name) { return p.files[name] ? 'src="' + p.files[name] + '"' : m; });
    gate.hidden = true;
    room.hidden = false;
    room.replaceChildren(style, box);
    texts();
    I.onChange(texts);
    window.scrollTo(0, 0);
  }

  function say(key) { note.textContent = key ? I.t(key) : ''; note.hidden = !key; }
  function forget() { try { localStorage.removeItem(KEY); } catch (e) {} }

  function go(password, quiet) {
    button.disabled = true;
    say(quiet ? '' : 'lk.opening');
    return open(password).then(function (p) {
      if (keep.checked) { try { localStorage.setItem(KEY, password); } catch (e) {} }
      say('');
      show(p);
    }, function (err) {
      button.disabled = false;
      var net = err && (err.message === 'net' || err instanceof TypeError);
      if (quiet && !net) forget();   // the password was changed
      if (quiet) return;
      say(net ? 'lk.net' : 'lk.wrong');
      input.select();
    });
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!button.disabled && input.value.trim()) go(input.value.trim());
  });
  document.addEventListener('click', function (e) {
    if (!e.target.closest || !e.target.closest('[data-lock-again]')) return;
    forget();
    location.reload();
  }, { signal: page.signal });

  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  if (saved) { keep.checked = true; go(saved, true); }
})();
