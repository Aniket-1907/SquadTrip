const ALLOWED_NAMES = ["Sparsh", "Kshitiz", "Rahul", "Takshu", "Diya"];
const SHEET_NAME = "Trip Responses";

const HEADERS = [
  "Submitted At", "Name", "Email", "WhatsApp", "Additional People",
  "Destinations", "Trip Vibe", "Other Places", "Budget Per Person",
  "Maximum Budget", "Accommodation", "Spending Style", "Earliest Departure",
  "Latest Return", "Date Flexibility", "Ideal Duration", "Transport",
  "Starting City", "Food Preference", "Must-do Activities", "Things to Avoid",
  "Additional Notes"
];

function doGet() {
  return HtmlService.createHtmlOutputFromFile("Index")
    .setTitle("Let's Plan the Trip")
    .addMetaTag("viewport", "width=device-width, initial-scale=1");
}

// Run setup() once from the Apps Script editor before deploying.
function setup() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  if (!ss) throw new Error("Open Apps Script from the Google Sheet: Extensions > Apps Script.");
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) sheet = ss.insertSheet(SHEET_NAME);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
  }
  return "Setup complete. Responses will be saved in the '" + SHEET_NAME + "' tab.";
}

function submitResponse(data) {
  if (!data || typeof data !== "object") throw new Error("Invalid submission.");
  const name = String(data.name || "").trim();
  const email = String(data.email || "").trim().toLowerCase();

  if (ALLOWED_NAMES.indexOf(name) === -1) throw new Error("Please select your name from the list.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error("Please enter a valid email address.");

  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheetByName(SHEET_NAME);
    if (!sheet) throw new Error("The response sheet is not set up yet. Ask the organizer to run setup().");

    const lastRow = sheet.getLastRow();
    if (lastRow > 1) {
      const emails = sheet.getRange(2, 3, lastRow - 1, 1).getDisplayValues().flat()
        .map(value => String(value).trim().toLowerCase());
      if (emails.includes(email)) {
        return { ok: false, message: "A response has already been submitted using this email address. If you need to change it, contact the trip organizer." };
      }
    }

    const destinations = Array.isArray(data.destinations) ? data.destinations : [];
    const destinationText = destinations
      .filter(d => d && String(d.place || "").trim())
      .map(d => `${String(d.place).trim()} — ${d.days || "?"} day(s), ${d.nights || "?"} night(s)`)
      .join(" | ");

    sheet.appendRow([
      new Date(), name, email, data.phone || "", data.people || "",
      destinationText, joinValues(data.vibe), data.otherPlaces || "",
      data.budget || "", data.stretch || "", data.stay || "", data.spending || "",
      data.startDate || "", data.endDate || "", data.flexibility || "",
      data.duration || "", joinValues(data.transport), data.departure || "",
      data.food || "", data.must || "", data.avoid || "", data.notes || ""
    ]);

    return { ok: true, message: "Thanks, " + name + "! Your trip ideas have been saved. You're all set." };
  } finally {
    lock.releaseLock();
  }
}

function joinValues(value) {
  if (Array.isArray(value)) return value.join(", ");
  return value || "";
}
