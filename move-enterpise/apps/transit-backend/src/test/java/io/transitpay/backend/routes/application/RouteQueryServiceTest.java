package io.transitpay.backend.routes.application;

import java.util.List;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;

class RouteQueryServiceTest {
    @Test
    void plansLegsAcrossKnownStops() {
        RouteQueryService service = new RouteQueryService();

        List<RoutePlanLeg> plan = service.plan("mile-2", "marina");

        assertEquals(2, plan.size());
        assertEquals("blue-line", plan.get(0).routeId());
    }
}
