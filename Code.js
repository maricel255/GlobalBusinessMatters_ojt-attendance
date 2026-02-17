const SHEET_ID = "1-kSurBJgtjDsUav5mDH6FDHqCSra7uYdsB3ETZriLUE";
const SHEET_NAME = "Sheet1"; // Make sure this matches your sheet tab name

function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index');
}

function logAction(name, action) {
  const sheet = SpreadsheetApp.openById(SHEET_ID).getSheetByName(SHEET_NAME);
  const now = new Date();
  
  sheet.appendRow([
    name,
    action,
    now,
    Utilities.formatDate(now, Session.getScriptTimeZone(), "yyyy-MM-dd")
  ]);

  return getLogs();
}

function getLogs() {
  const sheet = SpreadsheetApp.openById(SHEET_ID).getSheetByName(SHEET_NAME);
  return sheet.getDataRange().getValues();
}
 