package io.transitpay.paystack;

import com.fasterxml.jackson.databind.JsonNode;

public record PaystackWebhookEvent(
    String event,
    JsonNode data
) {
}
