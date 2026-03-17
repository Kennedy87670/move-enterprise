package io.transitpay.backend.routes.application;

public record RoutePlanLeg(
    String routeId,
    String routeName,
    String fromStopId,
    String toStopId,
    String mode
) {
}
