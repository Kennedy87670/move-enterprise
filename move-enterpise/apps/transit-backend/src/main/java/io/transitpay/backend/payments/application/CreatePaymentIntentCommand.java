package io.transitpay.backend.payments.application;

public record CreatePaymentIntentCommand(
    String email,
    int amount,
    String currency
) {
}
