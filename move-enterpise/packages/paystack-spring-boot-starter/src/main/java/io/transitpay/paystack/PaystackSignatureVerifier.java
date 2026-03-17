package io.transitpay.paystack;

import java.nio.charset.StandardCharsets;
import javax.crypto.Mac;
import javax.crypto.spec.SecretKeySpec;

public class PaystackSignatureVerifier {
    private static final String HMAC_SHA512 = "HmacSHA512";
    private final PaystackProperties properties;

    public PaystackSignatureVerifier(PaystackProperties properties) {
        this.properties = properties;
    }

    public boolean isValid(String payload, String signature) {
        if (payload == null || signature == null || properties.getWebhookSecret() == null) {
            return false;
        }

        return computeSignature(payload).equalsIgnoreCase(signature);
    }

    public String computeSignature(String payload) {
        try {
            Mac mac = Mac.getInstance(HMAC_SHA512);
            SecretKeySpec secretKeySpec = new SecretKeySpec(
                properties.getWebhookSecret().getBytes(StandardCharsets.UTF_8),
                HMAC_SHA512
            );
            mac.init(secretKeySpec);
            byte[] digest = mac.doFinal(payload.getBytes(StandardCharsets.UTF_8));
            return toHex(digest);
        } catch (Exception exception) {
            throw new IllegalStateException("Failed to compute Paystack signature", exception);
        }
    }

    private String toHex(byte[] bytes) {
        StringBuilder builder = new StringBuilder();
        for (byte item : bytes) {
            builder.append(String.format("%02x", item));
        }
        return builder.toString();
    }
}
