/* =========================================
   Home Page Script – Power Analyzer Dashboard
   Fetch Energy Delivered from 10 Google Sheets
   ========================================= */

/*
IMPORTANT:
---------
1. Each Google Sheet must be published to the web
2. Use the CSV link format below
3. Replace SHEET_ID_x with your actual Sheet IDs
4. Energy Delivered value should be in a known column
   (example: column named 'Energy Del')
*/

const panels = [
  { id: "edel01", sheetId: "SHEET_ID_1" },
  { id: "edel02", sheetId: "SHEET_ID_2" },
  { id: "edel03", sheetId: "SHEET_ID_3" },
  { id: "edel04", sheetId: "SHEET_ID_4" },
  { id: "edel05", sheetId: "SHEET_ID_5" },
  { id: "edel06", sheetId: "SHEET_ID_6" },
  { id: "edel07", sheetId: "SHEET_ID_7" },
  { id: "edel08", sheetId: "SHEET_ID_8" },
  { id: "edel09", sheetId: "SHEET_ID_9" },
  { id: "edel10", sheetId: "SHEET_ID_10" }
];

function fetchEnergyDelivered(panel) {
  const url = `https://docs.google.com/spreadsheets/d/${panel.sheetId}/gviz/tq?tqx=out:csv`;

  fetch(url)
    .then(response => response.text())
    .then(csv => {
      const rows = csv.split("\n");
      const headers = rows[0].split(",");

      const energyIndex = headers.findIndex(h =>
        h.replace(/\r/g, "").trim().toLowerCase() === "energy del"
      );

      if (energyIndex === -1) return;

      const lastRow = rows[rows.length - 1].split(",");
      const energyValue = lastRow[energyIndex];

      document.getElementById(panel.id).innerText = `${energyValue} kWh`;
    })
    .catch(error => {
      console.error("Error loading sheet:", error);
    });
}

function loadAllPanels() {
  panels.forEach(panel => fetchEnergyDelivered(panel));
}

// Load data on page load
document.addEventListener("DOMContentLoaded", loadAllPanels);

// Optional auto refresh every 60 seconds
setInterval(loadAllPanels, 60000);
