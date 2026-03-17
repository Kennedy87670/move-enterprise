package io.transitpay.backend.fares.api;

import jakarta.validation.constraints.NotBlank;

public record FareQuoteRequest(
    @NotBlank String originStopId,
    @NotBlank String destinationStopId
) {
}
