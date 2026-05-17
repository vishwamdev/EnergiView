/* =====================================
   Panel 01 – Current Analytics (Retentive)
   X-axis : Real Time (Last 1 Hour)
   Y-axis : Current (A)
   Data Persistence : localStorage
   ===================================== */

const STORAGE_KEY = "panel01_current_data";
const MAX_DURATION = 60 * 60 * 1000; // 1 hour

const ctx = document.getElementById("currentChart").getContext("2d");

/* ---- Load stored data ---- */
function loadStoredData() {
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored ? JSON.parse(stored) : { IA: [], IB: [], IC: [] };
}

/* ---- Save data ---- */
function saveData(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

let storedData = loadStoredData();

/* ---- Chart ---- */
const currentChart = new Chart(ctx, {
  type: "line",
  data: {
    datasets: [
      {
        label: "IA (A)",
        data: storedData.IA,
        borderWidth: 2,
        tension: 0.3
      },
      {
        label: "IB (A)",
        data: storedData.IB,
        borderWidth: 2,
        tension: 0.3
      },
      {
        label: "IC (A)",
        data: storedData.IC,
        borderWidth: 2,
        tension: 0.3
      }
    ]
  },
  options: {
    responsive: true,
    animation: false,

    plugins: {
      legend: { position: "top" }
    },

    scales: {
      x: {
        type: "time",
        time: {
          unit: "minute",
          stepSize: 10,
          displayFormats: { minute: "HH:mm" }
        },
        title: {
          display: true,
          text: "Time (Real Time)"
        }
      },
      y: {
        min: 0,
        max: 500,
        title: {
          display: true,
          text: "Current (A)"
        }
      }
    }
  }
});

/* ---- Add new data point ---- */
function addNewDataPoint() {
  const now = Date.now();

  // 🔹 TEMP data (replace with Google Sheets later)
  const ia = Math.random() * 400;
  const ib = Math.random() * 400;
  const ic = Math.random() * 400;

  storedData.IA.push({ x: now, y: ia });
  storedData.IB.push({ x: now, y: ib });
  storedData.IC.push({ x: now, y: ic });

  // Remove data older than 1 hour
  Object.keys(storedData).forEach(key => {
    storedData[key] = storedData[key].filter(
      point => point.x >= now - MAX_DURATION
    );
  });

  // Update chart
  currentChart.data.datasets[0].data = storedData.IA;
  currentChart.data.datasets[1].data = storedData.IB;
  currentChart.data.datasets[2].data = storedData.IC;

  saveData(storedData);
  currentChart.update("none");
}

/* ---- Update every 10 seconds ---- */
setInterval(addNewDataPoint, 10000);
