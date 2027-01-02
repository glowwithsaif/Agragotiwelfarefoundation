// New member requests -> Google Sheet. Setup steps are in MEMBER-SHEET-SETUP.txt
const TAB = 'Members';
const COLS = ['Submitted', 'Reference', 'Status', 'Name', 'Mobile', 'District', 'Upazila',
  'Date of Birth', 'Occupation', 'Religion', 'Blood Group', 'Last Donation',
  'Amount', 'Method', 'Sent From', 'Transaction ID', 'Paid To'];

const out = o => ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
// keep text as text: protects leading zeros and blocks formulas typed into the form
const text = v => (v === undefined || v === null || v === '') ? '' : "'" + String(v).slice(0, 200);

// Run this once from the editor. It creates the tab, headings and Status dropdown.
function setup() {
  const book = SpreadsheetApp.getActiveSpreadsheet();
  const s = book.getSheetByName(TAB) || book.insertSheet(TAB);
  s.getRange(1, 1, 1, COLS.length).setValues([COLS])
    .setFontWeight('bold').setBackground('#00664E').setFontColor('#FFFFFF');
  s.setFrozenRows(1);
  s.getRange('C2:C').setDataValidation(SpreadsheetApp.newDataValidation()
    .requireValueInList(['awaiting payment', 'pending', 'verified', 'rejected'], true).build());
  return s;
}

function doPost(e) {
  const d = JSON.parse(e.postData.contents);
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

// The website asks only for the status of one reference
function doGet(e) {
  const s = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(TAB);
  const row = s && e.parameter.ref && s.getDataRange().getValues().find(r => r[1] === e.parameter.ref);
  return out({ status: row ? row[2] : 'unknown' });
}
