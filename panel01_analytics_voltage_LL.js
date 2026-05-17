/* Panel 01 - Voltage LL Analytics JS (Retentive, Real-time) */

const STORAGE_KEY = "panel01_voltage_LL_data";
const MAX_DURATION = 60 * 60 * 1000; // 1 hour

const ctx = document.getElementById("voltageLLChart").getContext("2d");

function loadStoredData() {
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored ? JSON.parse(stored) : { VAB: [], VBC: [], VCA: [] };
}

function saveData(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

let storedData = loadStoredData();

const voltageLLChart = new Chart(ctx, {
  type: "line",
  data: {
    datasets: [
      { label: "V(AB)", data: storedData.VAB, borderWidth: 2, tension: 0.3 },
      { label: "V(BC)", data: storedData.VBC, borderWidth: 2, tension: 0.3 },
      { label: "V(CA)", data: storedData.VCA, borderWidth: 2, tension: 0.3 }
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
        title: { display: true, text: "Voltage (V)" }
      }
    }
  }
});

function addNewVoltagePoint() {
  const now = Date.now();

  const vab = 380 + Math.random() * 20;
  const vbc = 380 + Math.random() * 20;
  const vca = 380 + Math.random() * 20;

  storedData.VAB.push({ x: now, y: vab });
  storedData.VBC.push({ x: now, y: vbc });
  storedData.VCA.push({ x: now, y: vca });

  Object.keys(storedData).forEach(key => {
    storedData[key] = storedData[key].filter(point => point.x >= now - MAX_DURATION);
  });

  voltageLLChart.data.datasets[0].data = storedData.VAB;
  voltageLLChart.data.datasets[1].data = storedData.VBC;
  voltageLLChart.data.datasets[2].data = storedData.VCA;

  saveData(storedData);
  voltageLLChart.update("none");
}

setInterval(addNewVoltagePoint, 10000);
