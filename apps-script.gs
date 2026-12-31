// Use a NEW, PRIVATE spreadsheet (not the public donor sheet).
// Extensions > Apps Script > paste > Deploy > Web app (Execute as: Me, Access: Anyone).
// To verify a payment, change its status cell to: verified
const out = o => ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
const sheet = () => SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
function doPost(e) {
  const d = JSON.parse(e.postData.contents);
  sheet().appendRow([new Date(), String(d.ref).replace(/[^A-Z0-9-]/g, ''), 'pending', JSON.stringify(d)]);
  if (d.type === 'blood-request') MailApp.sendEmail(Session.getEffectiveUser().getEmail(), 'New blood request', JSON.stringify(d, null, 2));
  return out({ ok: true });
}
function doGet(e) {
  const row = sheet().getDataRange().getValues().find(r => r[1] === e.parameter.ref);
  return out({ status: row ? row[2] : 'unknown' });
}
