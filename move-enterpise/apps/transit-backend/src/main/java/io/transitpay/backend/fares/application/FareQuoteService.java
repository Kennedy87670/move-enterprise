package io.transitpay.backend.fares.application;

import io.transitpay.backend.routes.application.RouteQueryService;
import io.transitpay.backend.routes.domain.TransitRoute;
import io.transitpay.backend.routes.domain.TransitStop;
import java.util.LinkedHashSet;
import java.util.Set;
import org.springframework.stereotype.Service;

@Service
public class FareQuoteService {
    private final RouteQueryService routeQueryService;

    public FareQuoteService(RouteQueryService routeQueryService) {
        this.routeQueryService = routeQueryService;
    }

    public FareQuote quote(String originStopId, String destinationStopId) {
        Set<String> routeIds = new LinkedHashSet<>();
        int traversedStops = 0;
        boolean tracking = false;

        for (TransitRoute route : routeQueryService.findAll()) {
            for (TransitStop stop : route.stops()) {
                if (stop.id().equals(originStopId)) {
                    tracking = true;
                    routeIds.add(route.id());
                }

                if (tracking) {
                    traversedStops += 1;
                }

                if (stop.id().equals(destinationStopId) && tracking) {
                    int interchanges = Math.max(routeIds.size() - 1, 0);
                    int amount = 100 + (Math.max(traversedStops - 1, 1) * 75) + (interchanges * 50);
                    return new FareQuote(originStopId, destinationStopId, "NGN", amount);
                }
            }
        }

        throw new IllegalArgumentException("Unable to quote fare for the requested stops");
    }
}
