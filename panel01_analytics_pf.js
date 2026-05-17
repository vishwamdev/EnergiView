/* Panel 01 - Voltage LL Analytics JS (Retentive, Real-time) */

const STORAGE_KEY = "panel01_pf_data";
const MAX_DURATION = 60 * 60 * 1000; // 1 hour

const ctx = document.getElementById("pfChart").getContext("2d");

function loadStoredData() {
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored ? JSON.parse(stored) : { PF: []};
}

function saveData(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

let storedData = loadStoredData();

const pfChart = new Chart(ctx, {
  type: "line",
  data: {
    datasets: [
      { label: "PF", data: storedData.PF, borderWidth: 2, tension: 0.3 }
    ]
  },
  options: {
    responsive: true,
    animation: false,
    plugins: { legend: { position: "top" } },
    scales: {
      x: {
        type: "time",
        time: { unit: "minute", stepSize: 10, displayFormats: { minute: "HH:mm" } },
        title: { display: true, text: "Time (Real Time)" }
      },
      y: {
        min: 0,
        max: 1,
        title: { display: true, text: "Power Factor" }
      }
    }
  }
});

function addNewVoltagePoint() {
  const now = Date.now();

  const pf = 0.8 + Math.random() * 1;

  storedData.PF.push({ x: now, y: vab });

  Object.keys(storedData).forEach(key => {
    storedData[key] = storedData[key].filter(point => point.x >= now - MAX_DURATION);
  });

  pfChart.data.datasets[0].data = storedData.PF;

  saveData(storedData);
  pfChart.update("none");
}

setInterval(addNewVoltagePoint, 10000);
