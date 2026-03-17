import {
  buildStopIndex,
  collectInterchanges,
  findShortestPath
} from "../src/index.js";

const routes = [
  {
    id: "blue-line",
    name: "Blue Line",
    mode: "rail",
    stops: [
      { id: "mile-2", name: "Mile 2", lat: 6.47, lon: 3.29, zone: "west" },
      { id: "orile", name: "Orile", lat: 6.48, lon: 3.33, zone: "west" },
      { id: "marina", name: "Marina", lat: 6.45, lon: 3.4, zone: "island" }
    ]
  },
  {
    id: "ferry-link",
    name: "Ferry Link",
    mode: "ferry",
    stops: [
      { id: "marina", name: "Marina", lat: 6.45, lon: 3.4, zone: "island" },
      { id: "ikoyi", name: "Ikoyi", lat: 6.45, lon: 3.43, zone: "island" }
    ]
  }
];

console.log(buildStopIndex(routes));
console.log(collectInterchanges(routes));
console.log(findShortestPath(routes, "mile-2", "ikoyi", { defaultTravelMinutes: 6 }));
