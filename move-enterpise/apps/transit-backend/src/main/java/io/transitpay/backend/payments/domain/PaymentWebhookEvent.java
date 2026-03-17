package io.transitpay.backend.payments.domain;

public record PaymentWebhookEvent(
    String eventId,
    String provider,
    String eventType,
    String reference,
    String payload
) {
}
