package io.transitpay.paystack;

import java.math.BigDecimal;
import java.util.LinkedHashMap;
import java.util.Map;

public final class PaystackRequestFactory {
    private PaystackRequestFactory() {
    }

    public static Map<String, Object> transactionInitialize(
        String email,
        BigDecimal amountMajor,
        String reference,
        String currency
    ) {
        Map<String, Object> request = new LinkedHashMap<>();
        request.put("email", email);
        request.put("amount", toMinorUnits(amountMajor));
        request.put("reference", reference);
        request.put("currency", currency == null ? "NGN" : currency);
        return request;
    }

    public static Map<String, Object> customerCreate(
        String email,
        String firstName,
        String lastName,
        String phone
    ) {
        Map<String, Object> request = new LinkedHashMap<>();
        request.put("email", email);
        request.put("first_name", firstName);
        request.put("last_name", lastName);
        request.put("phone", phone);
        return request;
    }

    public static long toMinorUnits(BigDecimal amountMajor) {
        if (amountMajor == null) {
            throw new IllegalArgumentException("amountMajor is required");
        }

        return amountMajor.movePointRight(2).longValueExact();
    }
}
