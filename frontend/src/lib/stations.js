// Halt & Charge stations, shown on the network maps (Home, EV Drivers) and the Projects page.
// status: "operational" (open to drivers) or "development" (being built). Only list sites the client has approved for
// publishing, and never mark a station operational before it is open and working.
// Add connectors, hours and mapsUrl when a station opens; the map shows directions only for open stations.
// lat/lng are approximate and only used to place the pin on the South India map.
// Shape: { id, name, place, lat, lng, status, power, bays, summary, connectors?, hours?, mapsUrl? }
export const STATIONS = [
  {
    id: "chennai-ecr",
    name: "Chennai ECR",
    place: "French Village Food Court, East Coast Road (ECR), Chennai",
    lat: 12.88,
    lng: 80.25,
    status: "development",
    power: "120 kW DC fast charger",
    bays: 2,
    summary: "A fast-charging stop at a busy food court on the East Coast Road, so drivers can charge while they eat.",
  },
  {
    id: "tirunelveli-bypass",
    name: "Tirunelveli Bypass",
    place: "Tirunelveli Bypass, Tirunelveli",
    lat: 8.71,
    lng: 77.73,
    status: "development",
    power: "120 kW DC fast charger",
    bays: 2,
    summary: "A fast-charging stop on the Tirunelveli bypass for drivers travelling through southern Tamil Nadu.",
  },
  {
    id: "kodaikanal",
    name: "Kodaikanal",
    place: "Kodaikanal, Dindigul district",
    lat: 10.24,
    lng: 77.49,
    status: "development",
    power: "120 kW DC fast charger",
    bays: 2,
    summary: "A fast-charging stop in the hill town of Kodaikanal, for drivers visiting the hills.",
  },
];

export const STATION_STATUS = {
  operational: { label: "Open", cls: "text-brand-dark bg-brand-light border-brand-soft" },
  development: { label: "Being built", cls: "text-amber-800 bg-amber-50 border-amber-200 dark:text-amber-300 dark:bg-amber-400/10 dark:border-amber-400/30" },
  planned: { label: "Planned", cls: "text-fg-muted bg-soft border-line" },
};
