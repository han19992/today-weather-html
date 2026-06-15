const SPREADSHEET_ID = "1Ei5rmKQk6kZj7Dfj7DRvrDLz20nVuEq3iUglUMeBaGE";

function doPost(event) {
  const payload = JSON.parse(event.postData.contents || "{}");
  const sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheets()[0];

  if (sheet.getLastRow() === 0) {
    sheet.appendRow([
      "조회 시점",
      "조회자 정보",
      "입력 위치",
      "확인 위치",
      "온도",
      "날씨",
    ]);
  }

  sheet.appendRow([
    payload.searchedAt || new Date().toISOString(),
    payload.requester || "",
    payload.query || "",
    payload.resolvedLocation || "",
    payload.temperature || "",
    payload.condition || "",
  ]);

  return ContentService
    .createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}

function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify({ ok: true, sheetId: SPREADSHEET_ID }))
    .setMimeType(ContentService.MimeType.JSON);
}
