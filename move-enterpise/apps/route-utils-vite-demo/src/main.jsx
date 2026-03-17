import React, { useState } from "react";
import ReactDOM from "react-dom/client";

import {
  collectInterchanges,
  estimateFare,
  findNearestStop,
  findShortestPath,
  summarizeNetwork
} from "@transitpay/transit-route-utils";

import "./styles.css";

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

const interchanges = collectInterchanges(routes);
const summary = summarizeNetwork(routes);
const stopOptions = Array.from(
  new Map(
    routes.flatMap((route) => route.stops.map((stop) => [stop.id, stop]))
  ).values()
);

function App() {
  const [originStopId, setOriginStopId] = useState("mile-2");
  const [destinationStopId, setDestinationStopId] = useState("ikoyi");
  const path = findShortestPath(routes, originStopId, destinationStopId, {
    defaultTravelMinutes: 6,
    interchangePenalty: 2
  });
  const fare = estimateFare(path, routes, {
    baseFare: 100,
    perSegment: 50,
    interchangeSurcharge: 25
  });
  const nearestStop = findNearestStop(routes, 6.451, 3.401);

  return (
    <main className="page">
      <section className="hero">
        <p className="kicker">TransitPay OSS</p>
        <h1>Transit Route Utils</h1>
        <p className="lede">
          A Vite demo for route indexing, interchange detection, and shortest-path lookup.
        </p>
      </section>

      <section className="panel">
        <h2>Planner</h2>
        <div className="plannerGrid">
          <label className="field">
            <span>Origin</span>
            <select value={originStopId} onChange={(event) => setOriginStopId(event.target.value)}>
              {stopOptions.map((stop) => (
                <option key={stop.id} value={stop.id}>
                  {stop.name}
                </option>
              ))}
            </select>
          </label>
          <label className="field">
            <span>Destination</span>
            <select
              value={destinationStopId}
              onChange={(event) => setDestinationStopId(event.target.value)}
            >
              {stopOptions.map((stop) => (
                <option key={stop.id} value={stop.id}>
                  {stop.name}
                </option>
              ))}
            </select>
          </label>
        </div>
      </section>

      <section className="panel">
        <h2>Shortest Path</h2>
        <p>Total travel time: {path?.totalMinutes ?? "N/A"} minutes</p>
        <p>Estimated fare: {fare ? `${fare.currency} ${fare.amount}` : "Unavailable"}</p>
        <ul>
          {path?.segments.map((segment) => (
            <li key={`${segment.from}-${segment.to}`}>
              {segment.from} to {segment.to} via {segment.routeName} ({segment.mode})
            </li>
          ))}
        </ul>
      </section>

      <section className="panel">
        <h2>Interchanges</h2>
        <ul>
          {interchanges.map((item) => (
            <li key={item.stopId}>
              {item.stopName}: {item.routeIds.join(", ")}
            </li>
          ))}
        </ul>
      </section>

      <section className="panel statsGrid">
        <div>
          <h2>Network Summary</h2>
          <p>Routes: {summary.routeCount}</p>
          <p>Stops: {summary.stopCount}</p>
          <p>Segments: {summary.segmentCount}</p>
          <p>Interchanges: {summary.interchangeCount}</p>
        </div>
        <div>
          <h2>Nearest Stop Sample</h2>
          <p>{nearestStop?.stopName}</p>
          <p>{nearestStop?.distanceKm.toFixed(2)} km away</p>
          <p>Routes: {nearestStop?.routeIds.join(", ")}</p>
        </div>
      </section>
    </main>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
