package io.transitpay.backend.payments.domain;

public record PaymentIntent(
    String reference,
    String email,
    int amount,
    String currency,
    String provider,
    String status
){
    public PaymentIntent withStatus(String nextStatus) {
        return new PaymentIntent(reference, email, amount, currency, provider, nextStatus);
    }
}
