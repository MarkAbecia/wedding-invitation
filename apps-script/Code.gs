// Paste into your Google Sheet: Extensions > Apps Script
function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    const d = JSON.parse(e.postData.contents);
    const secret = PropertiesService.getScriptProperties().getProperty("RSVP_SECRET");
    if (!secret || d.secret !== secret) return reply({ ok: false, error: "unauthorized" });

    lock.waitLock(10000);
    const book = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = book.getSheetByName("RSVP") || book.insertSheet("RSVP");
    if (sheet.getLastRow() === 0)
      sheet.appendRow(["Updated", "Name", "Email", "Attending", "Seats", "Message", "Email sent"]);

    const email = d.email.toLowerCase();
    const seats = d.attending === "yes" ? d.guests : 0;
    const row = [new Date(), safe(d.name), safe(email), d.attending, seats, safe(d.message), "No"];
    const emails = sheet.getRange(1, 3, sheet.getLastRow(), 1).getValues().flat();
    const found = emails.indexOf(email);
    const n = found > 0 ? found + 1 : sheet.getLastRow() + 1;
    sheet.getRange(n, 1, 1, row.length).setValues([row]);

    // The RSVP is already saved, so an email failure must not fail the request
    try {
      sendConfirmation(d, seats);
      sheet.getRange(n, 7).setValue("Yes");
    } catch (err) {
      console.error(err);
    }
    return reply({ ok: true });
  } catch (err) {
    console.error(err);
    return reply({ ok: false, error: "failed" });
  } finally {
    lock.releaseLock();
  }
}

function sendConfirmation(d, seats) {
  const w = d.wedding;
  const details = w.events.map((x) => x.name + ": " + x.time + ", " + x.place).join("\n");
  const body = d.attending === "yes"
    ? "Your RSVP is confirmed for " + seats + " seat(s).\n\n" + w.dateText + "\n" + details + "\nAttire: " + w.attire
    : "We received your reply that you can't make it. You will be missed.";
  MailApp.sendEmail({
    to: d.email,
    subject: "RSVP received: " + w.bride + " and " + w.groom,
    body: "Hi " + d.name + ",\n\n" + body + "\n\nWith love,\n" + w.bride + " and " + w.groom,
    name: w.bride + " and " + w.groom,
  });
}

// Stops guest input from running as a spreadsheet formula
function safe(v) {
  return /^[=+\-@]/.test(v) ? "'" + v : v;
}

function reply(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
