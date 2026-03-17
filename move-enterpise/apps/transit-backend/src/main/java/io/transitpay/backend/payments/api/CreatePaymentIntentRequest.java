package io.transitpay.backend.payments.api;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;

public record CreatePaymentIntentRequest(
    @Email @NotBlank String email,
    @Min(1) int amount,
    String currency
) {
}
