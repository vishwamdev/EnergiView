/* Panel 01 - Voltage LL Analytics JS (Retentive, Real-time) */

const STORAGE_KEY = "panel01_energy_data";
const MAX_DURATION = 60 * 60 * 1000; // 1 hour

const ctx = document.getElementById("EnergyChart").getContext("2d");

function loadStoredData() {
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored ? JSON.parse(stored) : { E_Del: [], E_Rec: [] };
}

function saveData(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

let storedData = loadStoredData();

const EnergyChart = new Chart(ctx, {
  type: "line",
  data: {
    datasets: [
      { label: "Energy Delivered", data: storedData.E_Del, borderWidth: 2, tension: 0.3 },
      { label: "Energy Received", data: storedData.E_Rec, borderWidth: 2, tension: 0.3 }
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
        max: 500,
        title: { display: true, text: "Energy (kWh)" }
      }
    }
  }
});

function addNewVoltagePoint() {
  const now = Date.now();

  const edel = 380 + Math.random() * 20;
  const erec = 380 + Math.random() * 20;

  storedData.E_Del.push({ x: now, y: edel });
  storedData.E_Rec.push({ x: now, y: erec });

  Object.keys(storedData).forEach(key => {
    storedData[key] = storedData[key].filter(point => point.x >= now - MAX_DURATION);
  });

  EnergyChart.data.datasets[0].data = storedData.E_Del;
  EnergyChart.data.datasets[1].data = storedData.E_Rec;

  saveData(storedData);
  EnergyChart.update("none");
}

setInterval(addNewVoltagePoint, 10000);
