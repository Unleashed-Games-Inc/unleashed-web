// Anonymous result counter for the Haven class quiz (quiz/index.html).
//
// This is Google Apps Script. It lives inside the Google Sheet that holds the
// counts (Extensions > Apps Script), not on the website. This copy is kept in
// the repo so the deployed script has a source of record.
//
// It stores totals and nothing else. No name, id, address or time of day is
// written, and there is never a row per player: every row is a thing that can
// happen, with a count of how many times it has. Three tabs:
//
//   Counts   how many finished quizzes landed on each of today's classes
//            ("affinity") and on each future class ("calling"), across all languages
//   <lang>   one tab per UI language (English, Thai, Chinese (Hong Kong), ...), same
//            affinity/calling counts as Counts but only for players who took the quiz in
//            that language (sent as extra.uiLang) and allowed analytics. Totals only, and
//            the tab is created the first such result arrives.
//   Likes    how many players with each calling said they like each class
//   Tallies  everything else, as Group | Key | Count:
//              pair     affinity/calling together          (every result)
//              day      finished and started quizzes per calendar day, UTC
//              answer   which virtue won each question     \
//              role1/2  first and second role choice        |  sent only by a browser
//              device   phone, tablet or desktop            |  where analytics is
//              lang     two-letter browser language         |  allowed (see
//              source   direct, site, search, social, other |  assets/consent.js)
//              event    quiz started, retaken, shared ...   |
//              reach    how many got as far as question N   |
//              path     gentle or challenging, once question |
//                       1 is answered on it                  |
//              finished the path a finished quiz was on      |
//              view     which class cards were opened       |
//              element  which elements were opened         /
//
// What keeps this anonymous: answers are split up and added to per-question
// totals, so one player's set of answers is never kept together; the day is the
// only time recorded, and only against "started" and "finished"; device,
// language and source are counted on their own, never beside a result.
//
//   POST  { "affinity": "Healer", "calling": "Mystic" }            -> adds one result, returns the tallies
//         optional "extra": { answers: [["Tribute","res"], ...], role: ["Tank","Healer"],
//                             device: "phone", lang: "en", source: "site", path: "gentle",
//                             uiLang: "zh-HK" }   // the UI language the quiz was taken in;
//                                                 // counts the result into that language's tab too
//   POST  { "calling": "Mystic", "like": "Rogue", "was": "Monk" }  -> adds one to Mystic/Rogue and, if "was"
//                                                                     is a class, takes one off Mystic/Monk
//   POST  { "counts": { "event/quiz_start": 1, "reach/3": 1 } }    -> adds to the Tallies tab
//   GET                                                            -> returns the tallies
//
// Answer shape: { total, affinity: { name: count }, calling: { name: count } }
//
// Names must match CURRENT, CLASSES, DILEMMAS, V and ROLES in quiz/index.html. Anything else is ignored.

const AFFINITIES = ['Warrior', 'Mage', 'Ranger', 'Healer'];
const CALLINGS = [
  'Justicar', 'Firedancer', 'Wizard',
  'Zephyr', 'Tempest', 'Pathfinder', 'Shaman',
  'Enchanter', 'Frostweaver', 'Mystic',
  'Hammer', 'Monk', 'Earthmover',
  'Druid', 'Keeper', 'Scourge',
  'Warlock', 'Rogue', 'Sorcerer',
  'Paladin', 'Crusader', 'Lightbringer', 'Bard'
];
const SHEET_NAME = 'Counts';
const LIKES_NAME = 'Likes';
const TALLIES_NAME = 'Tallies';

// Per-language result tabs. The UI languages the site supports (must match SUPPORTED in
// assets/i18n.js). A finished result is also counted into its language's tab when
// extra.uiLang is one of these; the tab is titled by LANG_LABELS.
const SUPPORTED_LANGS = ['en', 'zh', 'zh-HK', 'fr', 'es', 'ja', 'ko', 'de', 'ru', 'pl', 'pt', 'uk', 'th', 'ms', 'id'];
const LANG_LABELS = {
  en: 'English', zh: 'Chinese (Simplified)', 'zh-HK': 'Chinese (Hong Kong)', fr: 'French',
  es: 'Spanish', ja: 'Japanese', ko: 'Korean', de: 'German', ru: 'Russian', pl: 'Polish',
  pt: 'Portuguese', uk: 'Ukrainian', th: 'Thai', ms: 'Malay', id: 'Indonesian'
};

// What the Tallies tab will accept. A key outside these lists is dropped, so the tab cannot be
// filled with free text.
const VIRTUES = ['wis', 'res', 'com', 'tol', 'sac', 'jus', 'pra'];
const ROLES = ['Tank', 'Melee', 'Ranged', 'Healer'];
const ELEMENTS = ['Light', 'Fire', 'Earth', 'Shadow', 'Water', 'Air', 'Life'];
const QUESTIONS = [
  'Tribute', 'Healing a thief', 'Fugitive', 'Guard job', 'Pardoned murderer', 'Irrational laws', 'Sick noble',
  'Conqueror\u2019s speech', 'Vineyard', 'Rebel thieves', 'Insult', 'Tribal child', 'Old dog', 'Alchemist thief',
  'Medicine', 'School speaker', 'Heretic in the barn', 'Foreign speaker', 'Father\u2019s murderer', 'Funeral bull',
  'Herbalist trial'
];
const EVENTS = ['quiz_start', 'quiz_resume', 'quiz_retake', 'share', 'classes_open', 'classes_locked',
  'alpha_signup_click', 'wishlist_click', 'video_click'];
const DEVICES = ['phone', 'tablet', 'desktop'];
const SOURCES = ['direct', 'site', 'search', 'social', 'other'];
const PATHS = ['gentle', 'challenging'];
const LAST_QUESTION = 12;   // questions in one run of the quiz
const MAX_KEYS = 60;        // most keys taken from one "counts" post
const MAX_PER_KEY = 20;     // most one post may add to one key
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
  // Keep an existing tab in step with the lists above: add a zero row for any class the tab has
  // never seen (a class added after the tab was first made).
  const rows = readRows_(sheet);
  const seen = {};
  rows.forEach(function (row) { seen[row[0] + '/' + row[1]] = true; });
  const missing = AFFINITIES.map(function (n) { return ['affinity', n, 0]; })
    .concat(CALLINGS.map(function (n) { return ['calling', n, 0]; }))
    .filter(function (row) { return !seen[row[0] + '/' + row[1]]; });
  if (missing.length) sheet.getRange(sheet.getLastRow() + 1, 1, missing.length, 3).setValues(missing);
  return sheet;
}

// A per-language result tab, same shape as Counts (Kind | Name | Count). Created on first use and
// kept in step with the class lists. `lang` is one of SUPPORTED_LANGS; the tab is titled by LANG_LABELS.
function langCountsSheet_(lang) {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  const title = LANG_LABELS[lang] || lang;
  let sheet = book.getSheetByName(title);
  if (!sheet) {
    sheet = book.insertSheet(title);
    const rows = [['Kind', 'Name', 'Count']]
      .concat(AFFINITIES.map(function (n) { return ['affinity', n, 0]; }))
      .concat(CALLINGS.map(function (n) { return ['calling', n, 0]; }));
    sheet.getRange(1, 1, rows.length, 3).setValues(rows);
    sheet.setFrozenRows(1);
    return sheet;
  }
  const existing = readRows_(sheet);
  const seen = {};
  existing.forEach(function (row) { seen[row[0] + '/' + row[1]] = true; });
  const missing = AFFINITIES.map(function (n) { return ['affinity', n, 0]; })
    .concat(CALLINGS.map(function (n) { return ['calling', n, 0]; }))
    .filter(function (row) { return !seen[row[0] + '/' + row[1]]; });
  if (missing.length) sheet.getRange(sheet.getLastRow() + 1, 1, missing.length, 3).setValues(missing);
  return sheet;
}

// Adds one to the affinity row and one to the calling row in a language's tab.
function bumpLangResult_(lang, affinity, calling) {
  const sheet = langCountsSheet_(lang);
  const rows = readRows_(sheet);
  rows.forEach(function (row, i) {
    if ((row[0] === 'affinity' && row[1] === affinity) || (row[0] === 'calling' && row[1] === calling)) {
      row[2] = (Number(row[2]) || 0) + 1;
      sheet.getRange(i + 2, 3).setValue(row[2]);
    }
  });
}

// The Likes tab: Calling | Liked | Count, one row per pair that has been picked. Created on first use.
function likesSheet_() {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = book.getSheetByName(LIKES_NAME);
  if (!sheet) {
    sheet = book.insertSheet(LIKES_NAME);
    sheet.getRange(1, 1, 1, 3).setValues([['Calling', 'Liked', 'Count']]);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

// Adds `by` (1 or -1) to the count for one calling/liked pair. A count never goes below zero.
function bumpLike_(sheet, rows, calling, liked, by) {
  for (let i = 0; i < rows.length; i++) {
    if (rows[i][0] === calling && rows[i][1] === liked) {
      rows[i][2] = Math.max(0, (Number(rows[i][2]) || 0) + by);
      sheet.getRange(i + 2, 3).setValue(rows[i][2]);
      return;
    }
  }
  if (by > 0) {
    rows.push([calling, liked, by]);
    sheet.getRange(rows.length + 1, 1, 1, 3).setValues([[calling, liked, by]]);
  }
}

// The Tallies tab: Group | Key | Count, one row per thing counted. Created on first use.
function talliesSheet_() {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = book.getSheetByName(TALLIES_NAME);
  if (!sheet) {
    sheet = book.insertSheet(TALLIES_NAME);
    sheet.getRange(1, 1, 1, 3).setValues([['Group', 'Key', 'Count']]);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

// Is this group/key one the Tallies tab keeps? Posts cannot write "pair" or "day": the script works those out.
function allowed_(group, key) {
  switch (group) {
    case 'event': return EVENTS.indexOf(key) >= 0;
    case 'reach': return /^\d{1,2}$/.test(key) && Number(key) >= 1 && Number(key) <= LAST_QUESTION;
    case 'view': return CALLINGS.indexOf(key) >= 0;
    case 'element': return ELEMENTS.indexOf(key) >= 0;
    case 'role1': case 'role2': return ROLES.indexOf(key) >= 0;
    case 'device': return DEVICES.indexOf(key) >= 0;
    case 'source': return SOURCES.indexOf(key) >= 0;
    case 'path': case 'finished': return PATHS.indexOf(key) >= 0;
    case 'lang': return /^[a-z]{2}$/.test(key);
    case 'answer': {
      const at = key.lastIndexOf('/');
      return at > 0 && QUESTIONS.indexOf(key.slice(0, at)) >= 0 && VIRTUES.indexOf(key.slice(at + 1)) >= 0;
    }
    default: return false;
  }
}

// Adds a batch of { "group/key": n } to the Tallies tab in one read and one write.
function addTallies_(adds) {
  const names = Object.keys(adds);
  if (!names.length) return;
  const sheet = talliesSheet_();
  const rows = readRows_(sheet);
  const at = {};
  rows.forEach(function (row, i) { at[row[0] + '/' + row[1]] = i; });
  const fresh = [];
  let changed = false;
  names.forEach(function (name) {
    const cut = name.indexOf('/');
    const group = name.slice(0, cut), key = name.slice(cut + 1);
    if (name in at) { rows[at[name]][2] = (Number(rows[at[name]][2]) || 0) + adds[name]; changed = true; }
    else fresh.push([group, key, adds[name]]);
  });
  if (changed) sheet.getRange(2, 3, rows.length, 1).setValues(rows.map(function (row) { return [row[2]]; }));
  if (fresh.length) {
    // keys are written as text, so a question number or a date is not turned into something else
    const range = sheet.getRange(rows.length + 2, 1, fresh.length, 3);
    range.setNumberFormats(fresh.map(function () { return ['@', '@', '0']; }));
    range.setValues(fresh);
  }
}

function today_() { return Utilities.formatDate(new Date(), 'UTC', 'yyyy-MM-dd'); }

// The optional "extra" on a finished result, turned into tallies. Each part is checked on its own.
function extraTallies_(extra, adds) {
  if (!extra || typeof extra !== 'object') return;
  const put = function (group, key) { if (allowed_(group, String(key))) adds[group + '/' + key] = 1; };
  if (Array.isArray(extra.answers)) {
    extra.answers.slice(0, LAST_QUESTION).forEach(function (a) {
      if (Array.isArray(a)) put('answer', a[0] + '/' + a[1]);
    });
  }
  if (Array.isArray(extra.role)) { put('role1', extra.role[0]); put('role2', extra.role[1]); }
  put('device', extra.device);
  put('lang', extra.lang);
  put('source', extra.source);
  put('finished', extra.path);
}

// A { "counts": { "group/key": n } } post, checked and capped.
function countTallies_(counts, adds) {
  if (!counts || typeof counts !== 'object') return;
  Object.keys(counts).slice(0, MAX_KEYS).forEach(function (name) {
    const cut = name.indexOf('/');
    const n = Math.floor(Number(counts[name]));
    if (cut < 1 || !(n >= 1) || !allowed_(name.slice(0, cut), name.slice(cut + 1))) return;
    adds[name] = Math.min(n, MAX_PER_KEY);
    if (name === 'event/quiz_start') adds['day/' + today_() + ' started'] = Math.min(n, MAX_PER_KEY);
  });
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
  const liked = CALLINGS.indexOf(body.calling) >= 0 && CALLINGS.indexOf(body.like) >= 0;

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
    if (valid && body.extra && SUPPORTED_LANGS.indexOf(body.extra.uiLang) >= 0) {
      bumpLangResult_(body.extra.uiLang, body.affinity, body.calling);
    }
    if (liked && body.like !== body.was) {
      const likes = likesSheet_();
      const likeRows = readRows_(likes);
      if (CALLINGS.indexOf(body.was) >= 0) bumpLike_(likes, likeRows, body.calling, body.was, -1);
      bumpLike_(likes, likeRows, body.calling, body.like, 1);
    }
    const adds = {};
    if (valid) {
      adds['pair/' + body.affinity + '/' + body.calling] = 1;
      adds['day/' + today_() + ' finished'] = 1;
      extraTallies_(body.extra, adds);
    }
    countTallies_(body.counts, adds);
    addTallies_(adds);
    return json_(tallies_(rows));
  } finally {
    lock.releaseLock();
  }
}
