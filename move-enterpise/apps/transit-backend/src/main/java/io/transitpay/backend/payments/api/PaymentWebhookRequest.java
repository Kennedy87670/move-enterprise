package io.transitpay.backend.payments.api;

import jakarta.validation.constraints.NotBlank;

public record PaymentWebhookRequest(
    @NotBlank String provider,
    @NotBlank String eventType,
    String reference,
    @NotBlank String payload
) {
}
