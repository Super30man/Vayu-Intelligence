const stations = [
  {
    id: "mock-1",
    name: "Bhubaneswar — Mock",
    status: "Live QC",
    pm25: 64,
    pm10: 112,
    uptime: "94%",
    lastUpdated: "14 mins ago",
    source: "OpenAQ v3 (mock)"
  },
  {
    id: "mock-2",
    name: "Cuttack — Mock",
    status: "Stale QC",
    pm25: 88,
    pm10: 145,
    uptime: "61%",
    lastUpdated: "6 hours ago",
    source: "OpenAQ v3 (mock)"
  },
  {
    id: "mock-3",
    name: "Jharsuguda — Mock",
    status: "Live QC",
    pm25: 102,
    pm10: 178,
    uptime: "89%",
    lastUpdated: "22 mins ago",
    source: "OpenAQ v3 (mock)"
  },
  {
    id: "mock-4",
    name: "Delhi — Mock",
    status: "Flagged",
    pm25: 245,
    pm10: 390,
    uptime: "47%",
    lastUpdated: "9 mins ago",
    source: "OpenAQ v3 (mock)"
  },
  {
    id: "mock-5",
    name: "Kolkata — Mock",
    status: "Live QC",
    pm25: 118,
    pm10: 196,
    uptime: "92%",
    lastUpdated: "18 mins ago",
    source: "OpenAQ v3 (mock)"
  }
];

const map = new maplibregl.Map({
  container: "map", // if you add id="map" to .map-box
  center: [82.8, 22.5], // [lng, lat] — MapLibre uses lng first, lat second
  zoom: 4.2,
  style: {
    version: 8,
    sources: {},
    layers: [
      {
        id: "ocean-bg",
        type: "background",
        paint: { "background-color": "#0077BE" }
      }
    ]
  }
});

const INDIA_STATES_URL =
  "https://raw.githubusercontent.com/geohacker/india/master/state/india_state.geojson";

map.on("load", () => {
  map.addSource("india-states", {
    type: "geojson",
    data: INDIA_STATES_URL
  });

  map.addLayer({
    id: "states-fill",
    type: "fill",
    source: "india-states",
    paint: {
      "fill-color": "#e2e8f0",
      "fill-opacity": 0.92
    }
  });

  map.addLayer({
    id: "states-border",
    type: "line",
    source: "india-states",
    paint: {
      "line-color": "#0f172a",
      "line-width": 1
    }
  });
});

function finddata(city) {
  return stations.find(station =>
    station.name.toLowerCase().includes(city.toLowerCase())
  ) || null;
}

function displaydata(city) {
  const data = finddata(city);

  if (!data) return;

  document.getElementById("name").textContent = data.name;
  document.getElementById("status-badge").textContent = data.status;

  document.getElementById("pm25").textContent =
    `PM2.5: ${data.pm25} µg/m³`;

  document.getElementById("pm10").textContent =
    `PM10: ${data.pm10} µg/m³`;

  document.getElementById("uptime").textContent =
    `Uptime (7d): ${data.uptime}`;

  document.getElementById("lastUpdated").textContent =
    `Last updated: ${data.lastUpdated}`;

  document.getElementById("source").textContent =
    `Source: ${data.source}`;
}

displaydata("Delhi");
