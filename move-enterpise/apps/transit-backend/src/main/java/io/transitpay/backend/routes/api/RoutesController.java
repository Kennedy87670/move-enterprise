package io.transitpay.backend.routes.api;

import io.transitpay.backend.routes.application.RouteQueryService;
import io.transitpay.backend.routes.application.RoutePlanLeg;
import io.transitpay.backend.routes.domain.TransitRoute;
import io.transitpay.backend.shared.api.ApiEnvelope;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/routes")
public class RoutesController {
    private final RouteQueryService routeQueryService;

    public RoutesController(RouteQueryService routeQueryService) {
        this.routeQueryService = routeQueryService;
    }

    @GetMapping
    public ApiEnvelope<List<TransitRoute>> listRoutes() {
        return new ApiEnvelope<>(routeQueryService.findAll());
    }

    @GetMapping("/{routeId}")
    public ResponseEntity<ApiEnvelope<TransitRoute>> getRoute(@PathVariable String routeId) {
        return routeQueryService.findById(routeId)
            .map(route -> ResponseEntity.ok(new ApiEnvelope<>(route)))
            .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @PostMapping("/plan")
    public ApiEnvelope<List<RoutePlanLeg>> planRoute(@Valid @RequestBody RoutePlanRequest request) {
        return new ApiEnvelope<>(
            routeQueryService.plan(request.originStopId(), request.destinationStopId())
        );
    }
}
