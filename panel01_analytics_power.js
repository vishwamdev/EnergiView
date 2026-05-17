/* Panel 01 - Power Analytics JS (Retentive, Real-time) */

const STORAGE_KEY = "panel01_power_data";
const MAX_DURATION = 60 * 60 * 1000; // 1 hour

const ctx = document.getElementById("PowerChart").getContext("2d");

function loadStoredData() {
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored ? JSON.parse(stored) : { P: [], Q: [], S: [] };
}

function saveData(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

let storedData = loadStoredData();

const PowerChart = new Chart(ctx, {
  type: "line",
  data: {
    datasets: [
      { label: "P (kW)", data: storedData.VAB, borderWidth: 2, tension: 0.3 },
      { label: "Q (kVar)", data: storedData.VBC, borderWidth: 2, tension: 0.3 },
      { label: "S (kVA)", data: storedData.VCA, borderWidth: 2, tension: 0.3 }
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
        max: 2000,
        title: { display: true, text: "Power" }
      }
    }
  }
});

function addNewVoltagePoint() {
  const now = Date.now();

  const p = 380 + Math.random() * 20;
  const q = 380 + Math.random() * 20;
  const s = 380 + Math.random() * 20;

  storedData.P.push({ x: now, y: p });
  storedData.Q.push({ x: now, y: q });
  storedData.S.push({ x: now, y: s });

  Object.keys(storedData).forEach(key => {
    storedData[key] = storedData[key].filter(point => point.x >= now - MAX_DURATION);
  });

  PowerChart.data.datasets[0].data = storedData.P;
  PowerChart.data.datasets[1].data = storedData.Q;
  PowerChart.data.datasets[2].data = storedData.S;

  saveData(storedData);
  PowerChart.update("none");
}

setInterval(addNewVoltagePoint, 10000);
