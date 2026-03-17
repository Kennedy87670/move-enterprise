package io.transitpay.paystack;

import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

class PaystackSignatureVerifierTest {
    @Test
    void validatesMatchingSignature() {
        PaystackProperties properties = new PaystackProperties();
        properties.setWebhookSecret("secret");
        PaystackSignatureVerifier verifier = new PaystackSignatureVerifier(properties);

        String payload = "{\"event\":\"charge.success\"}";
        String signature = verifier.computeSignature(payload);

        assertTrue(verifier.isValid(payload, signature));
    }

    @Test
    void rejectsNonMatchingSignature() {
        PaystackProperties properties = new PaystackProperties();
        properties.setWebhookSecret("secret");
        PaystackSignatureVerifier verifier = new PaystackSignatureVerifier(properties);

        assertFalse(verifier.isValid("{\"event\":\"charge.success\"}", "bad-signature"));
    }
}
