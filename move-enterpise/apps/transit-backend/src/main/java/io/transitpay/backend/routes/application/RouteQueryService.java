package io.transitpay.backend.routes.application;

import io.transitpay.backend.routes.domain.TransitRoute;
import io.transitpay.backend.routes.domain.TransitStop;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import org.springframework.stereotype.Service;

@Service
public class RouteQueryService {
    private final List<TransitRoute> routes = List.of(
        new TransitRoute(
            "blue-line",
            "Blue Line",
            "rail",
            List.of(
                new TransitStop("mile-2", "Mile 2", "west"),
                new TransitStop("orile", "Orile", "west"),
                new TransitStop("marina", "Marina", "island")
            )
        ),
        new TransitRoute(
            "ferry-link",
            "Ferry Link",
            "ferry",
            List.of(
                new TransitStop("marina", "Marina", "island"),
                new TransitStop("ikoyi", "Ikoyi", "island")
            )
        )
    );

    public List<TransitRoute> findAll() {
        return routes;
    }

    public Optional<TransitRoute> findById(String routeId) {
        return routes.stream()
            .filter(route -> route.id().equals(routeId))
            .findFirst();
    }

    public List<RoutePlanLeg> plan(String originStopId, String destinationStopId) {
        List<RoutePlanLeg> legs = new ArrayList<>();
        boolean tracking = false;

        for (TransitRoute route : routes) {
          for (int index = 0; index < route.stops().size(); index += 1) {
              TransitStop stop = route.stops().get(index);

              if (stop.id().equals(originStopId)) {
                  tracking = true;
              }

              if (tracking && index + 1 < route.stops().size()) {
                  TransitStop nextStop = route.stops().get(index + 1);
                  legs.add(new RoutePlanLeg(route.id(), route.name(), stop.id(), nextStop.id(), route.mode()));
              }

              if (stop.id().equals(destinationStopId) && tracking) {
                  return legs;
              }
          }
        }

        throw new IllegalArgumentException("Unable to plan route for the requested stops");
    }
}
