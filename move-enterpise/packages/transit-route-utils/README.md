# `@transitpay/transit-route-utils`

Utility functions for route normalization, stop indexing, transfer discovery, and shortest-path lookup.

## Example

```js
import { findShortestPath } from "@transitpay/transit-route-utils";

const result = findShortestPath(routes, "stop-a", "stop-d", {
  defaultTravelMinutes: 4
});
```

## Sample data shape

```js
const routes = [
  {
    id: "blue-line",
    name: "Blue Line",
    mode: "rail",
    stops: [
      { id: "ojota", name: "Ojota", lat: 6.58, lon: 3.38 },
      { id: "ikeja-along", name: "Ikeja Along", lat: 6.6, lon: 3.34 }
    ]
  }
];
```

## API

- `buildStopIndex(routes)`
- `buildAdjacencyGraph(routes, options)`
- `findShortestPath(routes, startStopId, endStopId, options)`
- `collectInterchanges(routes)`
