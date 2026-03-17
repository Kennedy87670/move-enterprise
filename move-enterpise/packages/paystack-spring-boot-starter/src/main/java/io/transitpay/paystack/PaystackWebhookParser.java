package io.transitpay.paystack;

import com.fasterxml.jackson.databind.ObjectMapper;

public class PaystackWebhookParser {
    private final ObjectMapper objectMapper;

    public PaystackWebhookParser(ObjectMapper objectMapper) {
        this.objectMapper = objectMapper;
    }

    public PaystackWebhookEvent parse(String payload) {
        try {
            return objectMapper.readValue(payload, PaystackWebhookEvent.class);
        } catch (Exception exception) {
            throw new IllegalArgumentException("Invalid Paystack webhook payload", exception);
        }
    }
}
