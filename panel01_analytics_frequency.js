/* Panel 01 - Voltage LL Analytics JS (Retentive, Real-time) */

const STORAGE_KEY = "panel01_frequency_data";
const MAX_DURATION = 60 * 60 * 1000; // 1 hour

const ctx = document.getElementById("frequencyChart").getContext("2d");

function loadStoredData() {
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored ? JSON.parse(stored) : { PF: []};
}

function saveData(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

let storedData = loadStoredData();

const frequencyChart = new Chart(ctx, {
  type: "line",
  data: {
    datasets: [
      { label: "Frequency", data: storedData.F, borderWidth: 2, tension: 0.3 }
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
        max: 60,
        title: { display: true, text: "Frequency (Hz)" }
      }
    }
  }
});

function addNewVoltagePoint() {
  const now = Date.now();

  const f = 50 + Math.random() * 1;

  storedData.F.push({ x: now, y: f });

  Object.keys(storedData).forEach(key => {
    storedData[key] = storedData[key].filter(point => point.x >= now - MAX_DURATION);
  });

  frequencyChart.data.datasets[0].data = storedData.PF;

  saveData(storedData);
  frequencyChart.update("none");
}

setInterval(addNewVoltagePoint, 10000);
