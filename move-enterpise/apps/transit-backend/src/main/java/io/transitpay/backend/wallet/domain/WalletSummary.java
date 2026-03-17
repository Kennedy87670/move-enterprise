package io.transitpay.backend.wallet.domain;

public record WalletSummary(
    String riderId,
    String riderName,
    int storedValue,
    String currency,
    String activeProduct,
    int weeklyTrips
) {
}
