/* =========================================
   Panel Page Script – Panel 01 (Reusable)
   Fetch PM2120 parameters from Google Sheet
   ========================================= */

/*
REQUIREMENTS:
-------------
1. Google Sheet must be published to web
2. Column headers must match exactly (case-insensitive):

IA, IB, IC,
V(AB), V(BC), V(CA),
V(AN), V(BN), V(CN),
Active P, Reactive P, Apparent P,
Power Factor,
Frequency,
Energy Del, Energy Rec

3. Latest row is treated as live data
*/

/* ================= CONFIG ================= */

// 👉 CHANGE THIS SHEET ID FOR EACH PANEL PAGE
const SHEET_ID = "SHEET_ID_PANEL_01";

const SHEET_URL = `https://docs.google.com/spreadsheets/d/${SHEET_ID}/gviz/tq?tqx=out:csv`;

/* ================= HELPERS ================= */

function setValue(id, value) {
  const el = document.getElementById(id);
  if (el) el.innerText = value;
}

function parseCSV(csv) {
  const lines = csv.trim().split("\n");
  const headers = lines[0].split(",").map(h => h.replace(/\r/g, "").trim());
  const lastRow = lines[lines.length - 1].split(",");

  let data = {};
  headers.forEach((header, index) => {
    data[header.toLowerCase()] = lastRow[index];
  });
  return data;
}

/* ================= MAIN FETCH ================= */

function loadPanelData() {
  fetch(SHEET_URL)
    .then(response => response.text())
    .then(csv => {
      const d = parseCSV(csv);

      // Current (A)
      setValue("ia", d["ia"]);
      setValue("ib", d["ib"]);
      setValue("ic", d["ic"]);

      // Voltage LL (V)
      setValue("vab", d["v(ab)"]);
      setValue("vbc", d["v(bc)"]);
      setValue("vca", d["v(ca)"]);

      // Voltage LN (V)
      setValue("van", d["v(an)"]);
      setValue("vbn", d["v(bn)"]);
      setValue("vcn", d["v(cn)"]);

      // Power
      setValue("p", d["active p"]);
      setValue("q", d["reactive p"]);
      setValue("s", d["apparent p"]);

      // Power Factor & Frequency
      setValue("pf", d["power factor"]);
      setValue("freq", d["frequency"]);

      // Energy
      setValue("edel", d["energy del"]);
      setValue("erec", d["energy rec"]);
    })
    .catch(err => console.error("Panel data load error:", err));
}

/* ================= AUTO LOAD ================= */

document.addEventListener("DOMContentLoaded", loadPanelData);

// Auto refresh every 30 seconds
setInterval(loadPanelData, 30000);

/* ================= ANALYTICS BUTTON ================= */
// Convert all elements with class 'analytics' to clickable buttons
// styled same as 'View Data' button from Home page
document.addEventListener("DOMContentLoaded", () => {

  const currentAnalytics = document.getElementById("analytics-current");

  if (currentAnalytics) {
    const btn = document.createElement("button");
    btn.innerText = "Analytics";
    btn.className = "analytics-btn";

    btn.onclick = () => {
      window.location.href = "panel_01_analytics_current.html";
    };

    currentAnalytics.innerHTML = "";
    currentAnalytics.appendChild(btn);
  }
  
/* ===== VOLTAGE (LL) ANALYTICS ===== */
  const voltageLLAnalytics = document.getElementById("analytics-voltage-ll");

  if (voltageLLAnalytics) {
    const btn = document.createElement("button");
    btn.innerText = "Analytics";
    btn.className = "analytics-btn";
    btn.onclick = () => {
      window.location.href = "panel_01_analytics_voltage_LL.html";
    };
    voltageLLAnalytics.appendChild(btn);
  }


/* ===== VOLTAGE (LN) ANALYTICS ===== */
  const voltageLNAnalytics = document.getElementById("analytics-voltage-ln");

  if (voltageLNAnalytics) {
    const btn = document.createElement("button");
    btn.innerText = "Analytics";
    btn.className = "analytics-btn";
    btn.onclick = () => {
      window.location.href = "panel_01_analytics_voltage_LN.html";
    };
    voltageLNAnalytics.appendChild(btn);
  }

/* ===== POWER ANALYTICS ===== */
  const powerAnalytics = document.getElementById("analytics-power");

  if (powerAnalytics) {
    const btn = document.createElement("button");
    btn.innerText = "Analytics";
    btn.className = "analytics-btn";
    btn.onclick = () => {
      window.location.href = "panel_01_analytics_power.html";
    };
    powerAnalytics.appendChild(btn);
  }

/* ===== ENERGY ANALYTICS ===== */
  const EnergyAnalytics = document.getElementById("analytics-energy");

  if (EnergyAnalytics) {
    const btn = document.createElement("button");
    btn.innerText = "Analytics";
    btn.className = "analytics-btn";
    btn.onclick = () => {
      window.location.href = "panel_01_analytics_energy.html";
    };
    EnergyAnalytics.appendChild(btn);
  }
  
/* ===== FREQUENCY ANALYTICS ===== */
  const FrequencyAnalytics = document.getElementById("analytics-frequency");

  if (FrequencyAnalytics) {
    const btn = document.createElement("button");
    btn.innerText = "Analytics";
    btn.className = "analytics-btn";
    btn.onclick = () => {
      window.location.href = "panel_01_analytics_frequency.html";
    };
    FrequencyAnalytics.appendChild(btn);
  }

/* ===== PF ANALYTICS ===== */
  const PFAnalytics = document.getElementById("analytics-pf");

  if (PFAnalytics) {
    const btn = document.createElement("button");
    btn.innerText = "Analytics";
    btn.className = "analytics-btn";
    btn.onclick = () => {
      window.location.href = "panel_01_analytics_pf.html";
    };
    PFAnalytics.appendChild(btn);
  }

});


