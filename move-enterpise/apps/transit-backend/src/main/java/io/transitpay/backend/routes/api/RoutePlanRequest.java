package io.transitpay.backend.routes.api;

import jakarta.validation.constraints.NotBlank;

public record RoutePlanRequest(
    @NotBlank String originStopId,
    @NotBlank String destinationStopId
) {
}
