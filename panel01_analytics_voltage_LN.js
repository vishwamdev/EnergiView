/* Panel 01 - Voltage LN Analytics JS (Retentive, Real-time) */

const STORAGE_KEY = "panel01_voltage_LN_data";
const MAX_DURATION = 60 * 60 * 1000; // 1 hour

const ctx = document.getElementById("voltageLNChart").getContext("2d");

function loadStoredData() {
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored ? JSON.parse(stored) : { VAN: [], VBN: [], VCN: [] };
}

function saveData(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

let storedData = loadStoredData();

const voltageLNChart = new Chart(ctx, {
  type: "line",
  data: {
    datasets: [
      { label: "V(AN)", data: storedData.VAN, borderWidth: 2, tension: 0.3 },
      { label: "V(BN)", data: storedData.VBN, borderWidth: 2, tension: 0.3 },
      { label: "V(CN)", data: storedData.VCN, borderWidth: 2, tension: 0.3 }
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

  storedData.VAN.push({ x: now, y: van });
  storedData.VBN.push({ x: now, y: vbn });
  storedData.VCN.push({ x: now, y: vcn });

  Object.keys(storedData).forEach(key => {
    storedData[key] = storedData[key].filter(point => point.x >= now - MAX_DURATION);
  });

  voltageLNChart.data.datasets[0].data = storedData.VAN;
  voltageLNChart.data.datasets[1].data = storedData.VBN;
  voltageLNChart.data.datasets[2].data = storedData.VCN;

  saveData(storedData);
  voltageLNChart.update("none");
}

setInterval(addNewVoltagePoint, 10000);
