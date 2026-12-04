// Anonymous result counter for the Haven class quiz (quiz/index.html).
//
// This is Google Apps Script. It lives inside the Google Sheet that holds the
// counts (Extensions > Apps Script), not on the website. This copy is kept in
// the repo so the deployed script has a source of record.
//
// It stores two tallies and nothing else: how many finished quizzes landed on
// each of today's classes ("affinity") and on each future class ("calling").
// No name, id, address or timestamp is written.
//
//   POST  { "affinity": "Healer", "calling": "Mystic" }  -> adds one, returns the tallies
//   GET                                                  -> returns the tallies
//
// Answer shape: { total, affinity: { name: count }, calling: { name: count } }
//
// Names must match CURRENT and CLASSES in quiz/index.html. Anything else is ignored.

const AFFINITIES = ['Warrior', 'Mage', 'Ranger', 'Healer'];
const CALLINGS = [
  'Justicar', 'Firedancer', 'Incendiary',
  'Zephyr', 'Tempest', 'Pathfinder', 'Shaman',
  'Mesmer', 'Frostweaver', 'Mystic',
  'Hammer', 'Monk', 'Earthmover',
  'Druid', 'Keeper', 'Scourge',
  'Shadowmender', 'Rogue', 'Warlock',
  'Paladin', 'Questor', 'Lightbringer'
];
const SHEET_NAME = 'Counts';
const RENAMED = { Mistic: 'Mystic' }; // old spelling -> current; its count carries over
const LOCK_WAIT_MS = 10000; // two results arriving together must not overwrite each other

// The Counts tab: Kind | Name | Count. Created on first use.
function countsSheet_() {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = book.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = book.insertSheet(SHEET_NAME);
    const rows = [['Kind', 'Name', 'Count']]
      .concat(AFFINITIES.map(function (n) { return ['affinity', n, 0]; }))
      .concat(CALLINGS.map(function (n) { return ['calling', n, 0]; }));
    sheet.getRange(1, 1, rows.length, 3).setValues(rows);
    sheet.setFrozenRows(1);
    return sheet;
  }
  // Keep an existing tab in step with the lists above: carry renamed classes over, then add a zero
  // row for any class the tab has never seen (a class added after the tab was first made).
  const rows = readRows_(sheet);
  const seen = {};
  rows.forEach(function (row, i) {
    if (row[0] === 'calling' && RENAMED[row[1]]) {
      row[1] = RENAMED[row[1]];
      sheet.getRange(i + 2, 2).setValue(row[1]);
    }
    seen[row[0] + '/' + row[1]] = true;
  });
  const missing = AFFINITIES.map(function (n) { return ['affinity', n, 0]; })
    .concat(CALLINGS.map(function (n) { return ['calling', n, 0]; }))
    .filter(function (row) { return !seen[row[0] + '/' + row[1]]; });
  if (missing.length) sheet.getRange(sheet.getLastRow() + 1, 1, missing.length, 3).setValues(missing);
  return sheet;
}

function readRows_(sheet) {
  const last = sheet.getLastRow();
  return last < 2 ? [] : sheet.getRange(2, 1, last - 1, 3).getValues();
}

function tallies_(rows) {
  const out = { total: 0, affinity: {}, calling: {} };
  rows.forEach(function (row) {
    if (out[row[0]] && typeof out[row[0]] === 'object') out[row[0]][row[1]] = Number(row[2]) || 0;
  });
  AFFINITIES.forEach(function (n) { out.total += out.affinity[n] || 0; });
  return out;
}

function json_(value) {
  return ContentService.createTextOutput(JSON.stringify(value)).setMimeType(ContentService.MimeType.JSON);
}

function doGet() {
  return json_(tallies_(readRows_(countsSheet_())));
}

function doPost(e) {
  let body = {};
  try { body = JSON.parse(e.postData.contents); } catch (err) { /* counted as nothing */ }
  const valid = AFFINITIES.indexOf(body.affinity) >= 0 && CALLINGS.indexOf(body.calling) >= 0;

  const lock = LockService.getScriptLock();
  lock.waitLock(LOCK_WAIT_MS);
  try {
    const sheet = countsSheet_();
    const rows = readRows_(sheet);
    if (valid) {
      rows.forEach(function (row, i) {
        const hit = (row[0] === 'affinity' && row[1] === body.affinity) || (row[0] === 'calling' && row[1] === body.calling);
        if (hit) {
          row[2] = (Number(row[2]) || 0) + 1;
          sheet.getRange(i + 2, 3).setValue(row[2]);
        }
      });
    }
    return json_(tallies_(rows));
  } finally {
    lock.releaseLock();
  }
}
