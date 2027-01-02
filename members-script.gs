// New members, donations and blood donors -> Google Sheet. Setup steps are in MEMBER-SHEET-SETUP.txt
const TAB = 'Members';
const COLS = ['Submitted', 'Reference', 'Status', 'Name', 'Mobile', 'District', 'Upazila',
  'Date of Birth', 'Occupation', 'Religion', 'Blood Group', 'Last Donation',
  'Amount', 'Method', 'Sent From', 'Transaction ID', 'Paid To'];

const DTAB = 'Donations';
const DCOLS = ['Submitted', 'Reference', 'Status', 'Name', 'WhatsApp', 'Amount', 'Method',
  'Sent From', 'Transaction ID', 'Account Holder', 'Last 4', 'Paid To', 'Send on WhatsApp'];

const BTAB = 'Donors';
const BCOLS = ['Submitted', 'Reference', 'Status', 'Name', 'Mobile', 'Blood Group', 'District', 'Upazila', 'Last Donation'];

const out = o => ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
// keep text as text: protects leading zeros and blocks formulas typed into the form
const text = v => (v === undefined || v === null || v === '') ? '' : "'" + String(v).slice(0, 200);

// Run this once from the editor. It creates all tabs, headings and Status dropdowns.
function setup() {
  setupTab(BTAB, BCOLS, ['new', 'added to list', 'rejected']);
  setupTab(DTAB, DCOLS, ['pending', 'matched', 'unmatched']);
  return setupTab(TAB, COLS, ['awaiting payment', 'pending', 'verified', 'rejected']);
}

function setupTab(name, cols, states) {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  const s = book.getSheetByName(name) || book.insertSheet(name);
  s.getRange(1, 1, 1, cols.length).setValues([cols])
    .setFontWeight('bold').setBackground('#00664E').setFontColor('#FFFFFF');
  s.setFrozenRows(1);
  s.getRange('C2:C').setDataValidation(SpreadsheetApp.newDataValidation()
    .requireValueInList(states, true).build());
  return s;
}

function doPost(e) {
  const d = JSON.parse(e.postData.contents);
  if (d.type === 'donation') return saveDonation(d);
  if (d.type === 'donor') return saveDonor(d);
  if (d.type !== 'member' && d.type !== 'membership-payment') return out({ ok: false });
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const s = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(TAB) || setup();
    const paid = d.type === 'membership-payment';
    const mobile = String(d.mobile || '').replace(/[\s-]/g, '');
    // one row per request: join form and first payment share it (matched by mobile)
    const rows = s.getDataRange().getValues();
    let at = -1;
    for (let i = rows.length - 1; i > 0 && mobile; i--) {
      if (String(rows[i][4]) === mobile && rows[i][2] !== 'verified') { at = i; break; }
    }
    const row = at < 0 ? COLS.map(() => '') : rows[at].slice(0, COLS.length);
    const values = {
      'Name': d.name, 'Mobile': mobile, 'District': d.district, 'Upazila': d.upazila,
      'Date of Birth': d.dob, 'Occupation': d.job, 'Religion': d.religion,
      'Blood Group': d.group, 'Last Donation': d.last
    };
    if (paid) Object.assign(values, {
      'Reference': d.ref, 'Amount': d.amount, 'Method': d.method,
      'Sent From': d.from, 'Transaction ID': d.txn, 'Paid To': d.to
    });
    const merged = COLS.map((c, i) => values[c] ? text(values[c]) : (i === 0 || i === 2 ? row[i] : text(row[i])));
    merged[0] = row[0] || new Date();
    if (!merged[1]) merged[1] = text(d.ref);
    merged[2] = paid ? 'pending' : (row[2] || 'awaiting payment');
    s.getRange(at < 0 ? rows.length + 1 : at + 1, 1, 1, COLS.length).setValues([merged]);
    if (paid) MailApp.sendEmail(Session.getEffectiveUser().getEmail(), 'New member payment to verify',
      'Name: ' + (d.name || '-') + '\nMobile: ' + (mobile || '-') + '\nAmount: ' + d.amount +
      '\nMethod: ' + d.method + '\nReference: ' + d.ref);
    return out({ ok: true });
  } finally {
    lock.releaseLock();
  }
}

function saveDonation(d) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const book = SpreadsheetApp.getActiveSpreadsheet();
    if (!book.getSheetByName(DTAB)) setup();
    const s = book.getSheetByName(DTAB);
    s.getRange(s.getDataRange().getValues().length + 1, 1, 1, DCOLS.length).setValues([[
      new Date(), text(d.ref), 'pending', text(d.name), text(d.mobile), text(d.amount), text(d.method),
      text(d.from), text(d.txn), text(d.holder), text(d.digits), text(d.to), '']]);
    MailApp.sendEmail(Session.getEffectiveUser().getEmail(), 'New donation to match',
      'Amount: ' + d.amount + '\nMethod: ' + d.method + '\nReference: ' + d.ref);
    return out({ ok: true });
  } finally {
    lock.releaseLock();
  }
}

function saveDonor(d) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const book = SpreadsheetApp.getActiveSpreadsheet();
    if (!book.getSheetByName(BTAB)) setup();
    const s = book.getSheetByName(BTAB);
    s.getRange(s.getDataRange().getValues().length + 1, 1, 1, BCOLS.length).setValues([[
      new Date(), text(d.ref), 'new', text(d.name), text(d.mobile), text(d.group),
      text(d.district), text(d.upazila), text(d.last)]]);
    return out({ ok: true });
  } finally {
    lock.releaseLock();
  }
}

// When you pick matched / unmatched, a ready-to-send WhatsApp link appears in the last column
function onEdit(e) {
  const s = e.range.getSheet();
  if (s.getName() !== DTAB || e.range.getColumn() > 3 || e.range.getLastColumn() < 3) return;
  for (let r = Math.max(2, e.range.getRow()); r <= e.range.getLastRow(); r++) {
    const v = s.getRange(r, 1, 1, DCOLS.length).getValues()[0];
    const [date, ref, status, name, mobile, amount, method] = v;
    const cell = s.getRange(r, DCOLS.length);
    const number = String(mobile).replace(/\D/g, '').slice(-11);
    let message = '';
    if (status === 'matched') message = '✅ DONATION RECEIPT\nAgragoti Welfare Foundation\n\nReceipt: ' + ref +
      '\nDonor: ' + (name || 'Well-wisher') + '\nAmount: ' + amount + ' BDT\nMethod: ' + method +
      '\nDate: ' + Utilities.formatDate(new Date(date), 'Asia/Dhaka', 'dd/MM/yyyy') + '\n\nThank you for giving.';
    if (status === 'unmatched') message = 'Agragoti Welfare Foundation\n\nWe could not match your donation (reference ' +
      ref + ', ' + amount + ' BDT). Please reply with your transaction details or a screenshot.';
    if (!message || number.length !== 11) { cell.setValue(''); continue; }
    cell.setFormula('=HYPERLINK("https://wa.me/88' + number + '?text=' + encodeURIComponent(message) + '","' +
      (status === 'matched' ? 'Send receipt' : 'Send message') + '")');
  }
}

// The website asks only for the status of one reference
// Public donor list from the "blood list" tab. Only these columns leave the sheet:
// phone numbers and any other columns are never sent to the website.
const PUBLIC_COLS = /^(sl|id)$|name|নাম|group|গ্রুপ|english|area|address|location|ঠিকানা|লোকেশন|count|times|donations|কতবার|availab|status|last/i;
const PRIVATE_COLS = /phone|mobile|contact|number|মোবাইল|ফোন/i;

function donorList() {
  const s = SpreadsheetApp.getActiveSpreadsheet().getSheets()
    .find(x => x.getName().toLowerCase().replace(/[\s_-]/g, '') === 'bloodlist');
  if (!s) return out({ error: 'No "blood list" tab' });
  const all = s.getDataRange().getDisplayValues();
  const head = all.findIndex(r => r.some(h => /group|গ্রুপ/i.test(h)) && r.some(h => /name|নাম/i.test(h)));
  if (head < 0) return out({ error: 'No Name / Blood Group headings' });
  const keep = all[head].map((h, i) => i).filter(i => {
    const h = all[head][i].trim();
    return PUBLIC_COLS.test(h) && !PRIVATE_COLS.test(h);
  });
  return out({ rows: all.slice(head).map(r => keep.map(i => r[i])) });
}

function doGet(e) {
  if (e.parameter.list === 'donors') return donorList();
  const book = SpreadsheetApp.getActiveSpreadsheet();
  const row = e.parameter.ref && [TAB, DTAB]
    .map(n => book.getSheetByName(n))
    .filter(Boolean)
    .reduce((found, s) => found || s.getDataRange().getValues().find(r => r[1] === e.parameter.ref), null);
  return out({ status: row ? row[2] : 'unknown' });
}
