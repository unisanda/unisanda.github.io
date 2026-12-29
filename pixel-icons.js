/*
  Unisanda's pixel icons, drawn in the style of the logo: black outline,
  flat bright fill, hard-edged light and shade.

  Every icon is a small drawing made of letters, one letter per pixel, so it
  can be edited right here:
    .          empty
    a, b, …    the icon's colours, listed in `c`. A colour is either one
               value, or [normal, light, dark]: light is used on the top and
               left edges, dark on the bottom and right edges.
    outline    true draws the black line around the shape by itself
  Icons without `c` take the text colour around them (the menu icons).

  nav.js turns each one into <symbol id="px-NAME">.
*/
(function () {
  'use strict';

  var INK = 'var(--px-ink)';          // black on light tiles, white on dark ones
  var LINE = 'var(--px-line)';        // the outline

  var ART = {
    /* ---------- link tiles ---------- */
    heart: { outline: true, c: { a: ['#ff9d3c', '#ffd27a', '#e8662f'], w: '#fff3d6' }, g: [
      '..aaaa....aaaa..',
      '.aaaaaa..aaaaaa.',
      'aaawwaaaaaaaaaaa',
      'aawwaaaaaaaaaaaa',
      'aawaaaaaaaaaaaaa',
      'aaaaaaaaaaaaaaaa',
      'aaaaaaaaaaaaaaaa',
      '.aaaaaaaaaaaaaa.',
      '..aaaaaaaaaaaa..',
      '...aaaaaaaaaa...',
      '....aaaaaaaa....',
      '.....aaaaaa.....',
      '......aaaa......',
      '.......aa.......'] },
    discord: { outline: true, c: { a: ['#5865f2', '#8d97ff', '#3b45b8'], w: '#ffffff' }, g: [
      '...aa......aa...',
      '..aaaa....aaaa..',
      '.aaaaaaaaaaaaaa.',
      '.aaaaaaaaaaaaaa.',
      'aaaaaaaaaaaaaaaa',
      'aaaawwaaaawwaaaa',
      'aaawwwaaaawwwaaa',
      'aaawwwaaaawwwaaa',
      'aaaawwaaaawwaaaa',
      'aaaaaaaaaaaaaaaa',
      'aaaawaaaaaawaaaa',
      '.aaaawwwwwwaaaa.',
      '..aaa......aaa..'] },
    instagram: { outline: true, c: { a: '#4f5bd5', b: '#962fbf', c: '#d62976', d: '#fa7e1e', e: '#feda75', w: '#ffffff' },
      // the five colours run diagonally, from the bottom left to the top right
      paint: function (x, y) { return 'edcba'.charAt(Math.min(4, Math.max(0, Math.floor((x + 15 - y - 4) / 5)))); }, g: [
      '..############..',
      '.##############.',
      '###wwwwwwwwww###',
      '##w##########w##',
      '##w#######ww#w##',
      '##w###wwww###w##',
      '##w##ww##ww##w##',
      '##w##w####w##w##',
      '##w##w####w##w##',
      '##w##ww##ww##w##',
      '##w###wwww###w##',
      '##w##########w##',
      '##w##########w##',
      '###wwwwwwwwww###',
      '.##############.',
      '..############..'] },
    x: { c: { i: INK }, g: [
      'iiiiii.......ii.',
      '.ii..ii.....ii..',
      '..ii..ii...ii...',
      '..ii..ii...ii...',
      '...ii..ii.ii....',
      '....ii..iii.....',
      '.....ii..ii.....',
      '.....ii..ii.....',
      '......ii..ii....',
      '.....iiii..ii...',
      '....ii..ii..ii..',
      '....ii..ii..ii..',
      '...ii....ii..ii.',
      '..ii......iiiiii'] },
    tiktok: { c: { i: INK, c: '#25f4ee', r: '#fe2c55' }, g: [
      '.......ciiir....',
      '.......ciiir....',
      '.......ciiiirr..',
      '.......ciiiiiiir',
      '.......ciiiiiiir',
      '.......ciiiiiiir',
      '..cccc.ciiirrrrr',
      '.ciiii.ciiir....',
      'ciiiii.ciiir....',
      'ciiiirrciiir....',
      'ciiir..ciiir....',
      'ciiir..ciiir....',
      'ciiiircciiir....',
      '.ciiiiiiiir.....',
      '..ciiiiiir......',
      '....rrrr........'] },
    youtube: { outline: true, c: { a: ['#ff1f3d', '#ff7a85', '#b8062a'], w: '#ffffff' }, g: [
      '.aaaaaaaaaaaaaa.',
      'aaaaaaaaaaaaaaaa',
      'aaaaaawaaaaaaaaa',
      'aaaaaawwwaaaaaaa',
      'aaaaaawwwwwaaaaa',
      'aaaaaawwwwwwaaaa',
      'aaaaaawwwwwaaaaa',
      'aaaaaawwwaaaaaaa',
      'aaaaaawaaaaaaaaa',
      'aaaaaaaaaaaaaaaa',
      '.aaaaaaaaaaaaaa.'] },
    twitch: { outline: true, c: { a: ['#9146ff', '#c39bff', '#5f22c4'], w: '#ffffff' }, g: [
      '..aaaaaaaaaaaaa',
      '.aaaaaaaaaaaaaa',
      'aaawwwwwwwwwwaa',
      'aaawwwwwwwwwwaa',
      'aaawwwaawwaawaa',
      'aaawwwaawwaawaa',
      'aaawwwaawwaawaa',
      'aaawwwaawwaawaa',
      'aaawwwwwwwwwwaa',
      'aaawwwwwwwwwaaa',
      'aaaaawwaaaaaaa.',
      'aaaaawaaaaaaa..',
      'aaaaaaaaaaaa...',
      '...aaaa........',
      '...aaa.........',
      '...aa..........'] },
    mail: { outline: true, c: { a: ['#fff3f5', '#ffffff', '#e2b9c3'], p: ['#d9466a', '#ff8fa8', '#a62a4a'] }, g: [
      'pppppppppppppppp',
      'pppppppppppppppp',
      'appppppppppppppa',
      'aappppppppppppaa',
      'aaappppppppppaaa',
      'aaaappppppppaaaa',
      'aaaaappppppaaaaa',
      'aaaaaappppaaaaaa',
      'aaaapaaaaaapaaaa',
      'aaapaaaaaaaapaaa',
      'aapaaaaaaaaaapaa',
      'aaaaaaaaaaaaaaaa'] },
    pad: { outline: true, c: { a: ['#c2385a', '#f07a96', '#7e1b36'], w: '#ffffff', y: '#ffd76a', k: '#2a0d14' }, g: [
      '...aaaa..aaaa...',
      '.aaaaaaaaaaaaaa.',
      'aaaakaaaaaaayaaa',
      'aaaakaaaaaaaaaaa',
      'aakkkkkaaawaayaa',
      'aaaakaaaaaaaaaaa',
      'aaaakaaaaaaawaaa',
      'aaaaaaaaaaaaaaaa',
      'aaaaaaaaaaaaaaaa',
      'aaaaaa....aaaaaa',
      'aaaaa......aaaaa',
      '.aaa........aaa.'] },
    arrow: { g: [
      '..#######',
      '..#######',
      '.....####',
      '....#####',
      '...###.##',
      '..###..##',
      '.###...##',
      '###......',
      '.#.......'] },

    /* ---------- the menu ---------- */
    'n-home': { g: [
      '.....##.....',
      '....####....',
      '...########.',
      '..#########.',
      '.##########.',
      '############',
      '.##########.',
      '.##########.',
      '.####..####.',
      '.####..####.',
      '.####..####.',
      '.####..####.'] },
    'n-calendar': { g: [
      '..##....##..',
      '############',
      '############',
      '############',
      '##........##',
      '##.##.....##',
      '##.##.....##',
      '##.....##.##',
      '##.....##.##',
      '##........##',
      '############',
      '.##########.'] },
    'n-gift': { g: [
      '..###..###..',
      '.##.####.##.',
      '..########..',
      '############',
      '#####..#####',
      '#####..#####',
      '............',
      '.####..####.',
      '.####..####.',
      '.####..####.',
      '.####..####.',
      '.####..####.'] },
    'n-apps': { g: [
      '#####..#####',
      '#####..#####',
      '#####..#####',
      '#####..#####',
      '#####..#####',
      '............',
      '............',
      '#####...##..',
      '#####...##..',
      '#####.######',
      '#####.######',
      '#####...##..'] },
    'n-users': { g: [
      '...###......',
      '..#####.###.',
      '..#####.####',
      '..#####.####',
      '...###..###.',
      '............',
      '..#####.###.',
      '.#######.###',
      '########.###',
      '########.###',
      '########.###',
      '............'] },
    'n-gamepad': { g: [
      '............',
      '..###..###..',
      '.##########.',
      '###.####.###',
      '##...##.#.##',
      '###.####.###',
      '############',
      '############',
      '####....####',
      '###......###',
      '.#........#.',
      '............'] },
    'n-star': { g: [
      '.....##.....',
      '.....##.....',
      '....####....',
      '############',
      '############',
      '.##########.',
      '..########..',
      '..########..',
      '.##########.',
      '.####..####.',
      '###......###',
      '#..........#'] },
    'n-trophy': { g: [
      '..########..',
      '############',
      '#.########.#',
      '#.########.#',
      '#.########.#',
      '.##########.',
      '...######...',
      '....####....',
      '.....##.....',
      '.....##.....',
      '...######...',
      '..########..'] },
    'n-chev-down': { g: [
      '............',
      '............',
      '............',
      '##........##',
      '###......###',
      '.###....###.',
      '..###..###..',
      '...######...',
      '....####....',
      '.....##.....',
      '............',
      '............'] },
    'n-search': { g: [
      '...####.....',
      '.########...',
      '.##....##...',
      '##......##..',
      '##......##..',
      '##......##..',
      '##......##..',
      '.##....##...',
      '.#########..',
      '...####.###.',
      '.........###',
      '..........##'] },
    'n-close': { g: [
      '##........##',
      '###......###',
      '.###....###.',
      '..###..###..',
      '...######...',
      '....####....',
      '....####....',
      '...######...',
      '..###..###..',
      '.###....###.',
      '###......###',
      '##........##'] },
    'n-sun': { g: [
      '.....##.....',
      '.#...##...#.',
      '..#......#..',
      '....####....',
      '...######...',
      '##.######.##',
      '##.######.##',
      '...######...',
      '....####....',
      '..#......#..',
      '.#...##...#.',
      '.....##.....'] },
    'n-moon': { g: [
      '....###.....',
      '..####......',
      '.####.......',
      '.####.......',
      '####........',
      '####........',
      '#####.......',
      '#####......#',
      '.######..###',
      '.##########.',
      '..########..',
      '....####....'] }
  };

  // the red heart on the wishlist button: the same drawing in other colours
  ART.like = { outline: true, c: { a: ['#e0284c', '#ff7d95', '#9c1230'], w: '#ffffff' }, g: ART.heart.g };

  function build(name) {
    var art = ART[name];
    var pad = art.outline ? 1 : 0;
    var h = art.g.length + pad * 2;
    var w = Math.max.apply(null, art.g.map(function (r) { return r.length; })) + pad * 2;
    function at(x, y) { return (art.g[y - pad] || '').charAt(x - pad) || '.'; }
    function empty(x, y) { return at(x, y) === '.'; }
    var fills = {};
    for (var y = 0; y < h; y++) {
      var run = null;
      for (var x = 0; x <= w; x++) {
        var col = null;
        if (x < w) {
          var k = at(x, y);
          if (k === '.') {
            if (art.outline && !(empty(x - 1, y) && empty(x + 1, y) && empty(x, y - 1) && empty(x, y + 1))) col = LINE;
          } else if (!art.c) col = 'currentColor';
          else {
            if (k === '#') k = art.paint(x - pad, y - pad);
            col = art.c[k];
            if (Array.isArray(col)) {
              col = empty(x, y + 1) || empty(x + 1, y) ? col[2] : empty(x, y - 1) || empty(x - 1, y) ? col[1] : col[0];
            }
          }
        }
        if (run && run.col !== col) {
          (fills[run.col] = fills[run.col] || []).push('M' + run.x + ' ' + y + 'h' + (x - run.x) + 'v1H' + run.x + 'z');
          run = null;
        }
        if (col && !run) run = { col: col, x: x };
      }
    }
    // every icon sits in the middle of a square, on whole pixels
    var side = Math.max(w, h, art.c ? 18 : 0);
    var dx = Math.floor((side - w) / 2), dy = Math.floor((side - h) / 2);
    return '<symbol id="px-' + name + '" viewBox="' + -dx + ' ' + -dy + ' ' + side + ' ' + side + '" shape-rendering="crispEdges">' +
      Object.keys(fills).map(function (f) { return '<path style="fill:' + f + '" d="' + fills[f].join('') + '"/>'; }).join('') + '</symbol>';
  }

  window.UniPixels = { sprite: Object.keys(ART).map(build).join(''), names: Object.keys(ART) };
})();
