const DEFAULT_TRAVEL_MINUTES = 5;
const DEFAULT_BASE_FARE = 100;
const DEFAULT_FARE_PER_SEGMENT = 50;

function normalizeStop(stop) {
  return {
    id: String(stop.id),
    name: String(stop.name),
    lat: Number(stop.lat),
    lon: Number(stop.lon),
    zone: stop.zone ?? null,
    metadata: stop.metadata ?? {}
  };
}

function normalizeRoute(route) {
  return {
    id: String(route.id),
    name: String(route.name),
    mode: route.mode ?? "bus",
    color: route.color ?? null,
    fareMultiplier: Number(route.fareMultiplier ?? 1),
    stops: Array.isArray(route.stops) ? route.stops.map(normalizeStop) : []
  };
}

function toRadians(value) {
  return (value * Math.PI) / 180;
}

function calculateDistanceInKm(left, right) {
  const earthRadiusKm = 6371;
  const dLat = toRadians(right.lat - left.lat);
  const dLon = toRadians(right.lon - left.lon);
  const lat1 = toRadians(left.lat);
  const lat2 = toRadians(right.lat);

  const haversine =
    Math.sin(dLat / 2) ** 2 +
    Math.sin(dLon / 2) ** 2 * Math.cos(lat1) * Math.cos(lat2);

  return 2 * earthRadiusKm * Math.asin(Math.sqrt(haversine));
}

export function buildStopIndex(routes) {
  const index = new Map();

  for (const route of routes.map(normalizeRoute)) {
    for (const stop of route.stops) {
      const current = index.get(stop.id);

      if (current) {
        current.routeIds.add(route.id);
        if (!current.zones.includes(stop.zone) && stop.zone) {
          current.zones.push(stop.zone);
        }
        continue;
      }

      index.set(stop.id, {
        ...stop,
        routeIds: new Set([route.id]),
        zones: stop.zone ? [stop.zone] : []
      });
    }
  }

  return index;
}

export function buildAdjacencyGraph(routes, options = {}) {
  const defaultTravelMinutes = options.defaultTravelMinutes ?? DEFAULT_TRAVEL_MINUTES;
  const graph = new Map();

  for (const route of routes.map(normalizeRoute)) {
    for (let i = 0; i < route.stops.length; i += 1) {
      const current = route.stops[i];

      if (!graph.has(current.id)) {
        graph.set(current.id, []);
      }

      const next = route.stops[i + 1];
      if (!next) {
        continue;
      }

      const edge = {
        to: next.id,
        routeId: route.id,
        routeName: route.name,
        mode: route.mode,
        weight: defaultTravelMinutes
      };

      const reverseEdge = {
        to: current.id,
        routeId: route.id,
        routeName: route.name,
        mode: route.mode,
        weight: defaultTravelMinutes
      };

      graph.get(current.id).push(edge);
      if (!graph.has(next.id)) {
        graph.set(next.id, []);
      }
      graph.get(next.id).push(reverseEdge);
    }
  }

  return graph;
}

export function findShortestPath(routes, startStopId, endStopId, options = {}) {
  const graph = buildAdjacencyGraph(routes, options);
  const interchangePenalty = options.interchangePenalty ?? 0;
  const distances = new Map([[startStopId, 0]]);
  const previous = new Map();
  const visited = new Set();
  const queue = [{ stopId: startStopId, cost: 0, routeId: null }];

  while (queue.length > 0) {
    queue.sort((left, right) => left.cost - right.cost);
    const current = queue.shift();

    if (!current || visited.has(current.stopId)) {
      continue;
    }

    if (current.stopId === endStopId) {
      break;
    }

    visited.add(current.stopId);

    for (const edge of graph.get(current.stopId) ?? []) {
      const transferPenalty =
        current.routeId && current.routeId !== edge.routeId ? interchangePenalty : 0;
      const nextDistance = current.cost + edge.weight + transferPenalty;
      const recordedDistance = distances.get(edge.to);

      if (recordedDistance !== undefined && recordedDistance <= nextDistance) {
        continue;
      }

      distances.set(edge.to, nextDistance);
      previous.set(edge.to, {
        from: current.stopId,
        edge
      });
      queue.push({
        stopId: edge.to,
        cost: nextDistance,
        routeId: edge.routeId
      });
    }
  }

  if (!distances.has(endStopId)) {
    return null;
  }

  const segments = [];
  let cursor = endStopId;

  while (cursor !== startStopId) {
    const record = previous.get(cursor);
    if (!record) {
      return null;
    }

    segments.unshift({
      from: record.from,
      to: cursor,
      routeId: record.edge.routeId,
      routeName: record.edge.routeName,
      mode: record.edge.mode,
      weight: record.edge.weight
    });
    cursor = record.from;
  }

  return {
    startStopId,
    endStopId,
    totalMinutes: distances.get(endStopId),
    segments
  };
}

export function collectInterchanges(routes) {
  const stopIndex = buildStopIndex(routes);
  const interchanges = [];

  for (const stop of stopIndex.values()) {
    if (stop.routeIds.size < 2) {
      continue;
    }

    interchanges.push({
      stopId: stop.id,
      stopName: stop.name,
      routeIds: Array.from(stop.routeIds),
      zones: stop.zones
    });
  }

  return interchanges;
}

export function findNearestStop(routes, latitude, longitude) {
  const stopIndex = buildStopIndex(routes);
  let nearest = null;

  for (const stop of stopIndex.values()) {
    const distanceKm = calculateDistanceInKm(
      { lat: latitude, lon: longitude },
      { lat: stop.lat, lon: stop.lon }
    );

    if (!nearest || distanceKm < nearest.distanceKm) {
      nearest = {
        stopId: stop.id,
        stopName: stop.name,
        distanceKm,
        routeIds: Array.from(stop.routeIds),
        zones: stop.zones
      };
    }
  }

  return nearest;
}

export function summarizeNetwork(routes) {
  const normalizedRoutes = routes.map(normalizeRoute);
  const stopIndex = buildStopIndex(normalizedRoutes);
  const modeCounts = {};
  let edgeCount = 0;

  for (const route of normalizedRoutes) {
    modeCounts[route.mode] = (modeCounts[route.mode] ?? 0) + 1;
    edgeCount += Math.max(route.stops.length - 1, 0);
  }

  return {
    routeCount: normalizedRoutes.length,
    stopCount: stopIndex.size,
    interchangeCount: collectInterchanges(normalizedRoutes).length,
    segmentCount: edgeCount,
    modeCounts
  };
}

export function estimateFare(path, routes, options = {}) {
  if (!path) {
    return null;
  }

  const normalizedRoutes = routes.map(normalizeRoute);
  const routeLookup = new Map(normalizedRoutes.map((route) => [route.id, route]));
  const baseFare = options.baseFare ?? DEFAULT_BASE_FARE;
  const perSegment = options.perSegment ?? DEFAULT_FARE_PER_SEGMENT;
  const interchangeSurcharge = options.interchangeSurcharge ?? 0;

  let amount = baseFare;
  let previousRouteId = null;

  for (const segment of path.segments) {
    const route = routeLookup.get(segment.routeId);
    const fareMultiplier = route?.fareMultiplier ?? 1;
    amount += perSegment * fareMultiplier;

    if (previousRouteId && previousRouteId !== segment.routeId) {
      amount += interchangeSurcharge;
    }

    previousRouteId = segment.routeId;
  }

  return {
    amount,
    currency: options.currency ?? "NGN",
    segmentCount: path.segments.length
  };
}
