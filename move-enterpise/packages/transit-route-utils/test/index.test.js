import test from "node:test";
import assert from "node:assert/strict";

import {
  buildAdjacencyGraph,
  buildStopIndex,
  collectInterchanges,
  estimateFare,
  findNearestStop,
  findShortestPath
  ,
  summarizeNetwork
} from "../src/index.js";

const routes = [
  {
    id: "b1",
    name: "Blue Line",
    fareMultiplier: 1.2,
    stops: [
      { id: "stop-a", name: "Ojota", lat: 6.58, lon: 3.38, zone: "mainland" },
      { id: "stop-b", name: "Maryland", lat: 6.57, lon: 3.37, zone: "mainland" },
      { id: "stop-c", name: "Ikeja Along", lat: 6.6, lon: 3.34, zone: "mainland" }
    ]
  },
  {
    id: "r2",
    name: "Red Connector",
    stops: [
      { id: "stop-c", name: "Ikeja Along", lat: 6.6, lon: 3.34, zone: "mainland" },
      { id: "stop-d", name: "Alausa", lat: 6.61, lon: 3.36, zone: "mainland" }
    ]
  }
];

test("buildStopIndex merges shared stops across routes", () => {
  const index = buildStopIndex(routes);

  assert.equal(index.size, 4);
  assert.deepEqual(Array.from(index.get("stop-c").routeIds), ["b1", "r2"]);
});

test("buildAdjacencyGraph creates forward and reverse edges", () => {
  const graph = buildAdjacencyGraph(routes, { defaultTravelMinutes: 4 });

  assert.equal(graph.get("stop-b")[0].to, "stop-a");
  assert.equal(graph.get("stop-b")[1].to, "stop-c");
});

test("findShortestPath returns weighted route segments", () => {
  const result = findShortestPath(routes, "stop-a", "stop-d", {
    defaultTravelMinutes: 4
  });

  assert.equal(result.totalMinutes, 12);
  assert.equal(result.segments.length, 3);
  assert.equal(result.segments[2].routeId, "r2");
});

test("collectInterchanges lists transfer stops", () => {
  const interchanges = collectInterchanges(routes);

  assert.equal(interchanges.length, 1);
  assert.equal(interchanges[0].stopId, "stop-c");
});

test("findNearestStop resolves the closest indexed stop", () => {
  const nearest = findNearestStop(routes, 6.579, 3.381);

  assert.equal(nearest.stopId, "stop-a");
  assert.equal(nearest.routeIds[0], "b1");
});

test("summarizeNetwork counts modes, stops, and segments", () => {
  const summary = summarizeNetwork(routes);

  assert.equal(summary.routeCount, 2);
  assert.equal(summary.stopCount, 4);
  assert.equal(summary.interchangeCount, 1);
  assert.equal(summary.segmentCount, 3);
  assert.equal(summary.modeCounts.bus, 2);
});

test("estimateFare supports route multipliers and interchange surcharges", () => {
  const path = findShortestPath(routes, "stop-a", "stop-d", {
    defaultTravelMinutes: 4,
    interchangePenalty: 2
  });
  const fare = estimateFare(path, routes, {
    baseFare: 100,
    perSegment: 50,
    interchangeSurcharge: 25
  });

  assert.equal(fare.amount, 295);
  assert.equal(fare.currency, "NGN");
});
