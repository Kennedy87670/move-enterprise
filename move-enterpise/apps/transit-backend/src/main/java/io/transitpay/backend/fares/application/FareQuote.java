package io.transitpay.backend.fares.application;

public record FareQuote(
    String originStopId,
    String destinationStopId,
    String currency,
    int amount
) {
}
