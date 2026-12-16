/**
 * Unisanda community vote → Google Sheet
 *
 * Paste this into the Apps Script editor of a Google Sheet
 * (Extensions → Apps Script) and deploy it as a web app. It records every
 * vote sent by test3/vote/ in a tab called "Votes", and keeps two result
 * tabs up to date:
 *   Results  votes for each nominee, per award, most voted first
 *   Written  the game names followers wrote themselves, with the number
 *            of votes for each name
 * Step-by-step setup is in README.md next to this file.
 */

var VOTES = 'Votes';
var RESULTS = 'Results';
var WRITTEN = 'Written';
var MAX_TEXT = 60;       // longest written answer

// the vote page sends each vote here
function doPost(e) {
  try {
    var d = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    // the page has a hidden field that only bots fill in: say "ok", save nothing
    if (d.website) return reply({ ok: true });

    var poll = clean(d.poll, 40);
    var category = clean(d.category, 40);
    var choice = clean(d.choice, MAX_TEXT);
    var voter = clean(d.voter, 40);
    if (!poll || !category || !choice) return reply({ ok: false, error: 'missing fields' });

    var lock = LockService.getScriptLock();
    lock.waitLock(20000);
    try {
      var sh = votesSheet();
      var row = [new Date(), poll, category, choice, d.custom ? 'written' : 'option', clean(d.lang, 5), voter];
      // the same visitor changing their vote replaces their earlier row
      var at = voter ? findVote(sh, poll, category, voter) : 0;
      if (at) sh.getRange(at, 1, 1, row.length).setValues([row]);
      else sh.appendRow(row);
    } finally {
      lock.releaseLock();
    }
    return reply({ ok: true });
  } catch (err) {
    return reply({ ok: false, error: String(err) });
  }
}

// opening the web app URL in a browser shows that it is running
function doGet() {
  return reply({ ok: true, service: 'unisanda-vote' });
}

// run this once from the editor: it creates the sheets and asks for permission
function setup() {
  votesSheet();
}

function votesSheet() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(VOTES) || ss.insertSheet(VOTES);
  if (sh.getLastRow() === 0) {
    sh.appendRow(['Time', 'Poll', 'Award', 'Choice', 'Kind', 'Language', 'Voter']);
    sh.setFrozenRows(1);
  }
  if (!ss.getSheetByName(RESULTS)) {
    // votes for each nominee, per award, most voted first
    ss.insertSheet(RESULTS).getRange('A1').setFormula(
      '=IFERROR(QUERY(' + VOTES + '!A:G,"select B, C, D, count(A) where E = \'option\' ' +
      'group by B, C, D order by B, C, count(A) desc ' +
      'label B \'Poll\', C \'Award\', D \'Nominee\', count(A) \'Votes\'",1),"No votes for the nominees yet")');
  }
  if (!ss.getSheetByName(WRITTEN)) {
    // names followers wrote, per award, most written first. lower() counts
    // "Hades" and "hades" together (it shows them in lower case).
    ss.insertSheet(WRITTEN).getRange('A1').setFormula(
      '=IFERROR(QUERY(' + VOTES + '!A:G,"select B, C, lower(D), count(A) where E = \'written\' ' +
      'group by B, C, lower(D) order by B, C, count(A) desc ' +
      'label B \'Poll\', C \'Award\', lower(D) \'Written game\', count(A) \'Votes\'",1),"No written games yet")');
  }
  return sh;
}

function findVote(sh, poll, category, voter) {
  var last = sh.getLastRow();
  if (last < 2) return 0;
  var v = sh.getRange(2, 2, last - 1, 6).getValues();   // Poll … Voter
  for (var i = 0; i < v.length; i++) {
    if (v[i][0] === poll && v[i][1] === category && v[i][5] === voter) return i + 2;
  }
  return 0;
}

// plain short text only; nothing a spreadsheet would run as a formula
function clean(v, max) {
  return String(v == null ? '' : v)
    .replace(/[\u0000-\u001f\u007f]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/^[=+\-@\s]+/, '')
    .slice(0, max);
}

function reply(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
