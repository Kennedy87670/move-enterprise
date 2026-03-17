package io.transitpay.paystack;

import java.math.BigDecimal;
import java.util.Map;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;

class PaystackRequestFactoryTest {
    @Test
    void convertsMajorCurrencyAmountToMinorUnits() {
        assertEquals(4250L, PaystackRequestFactory.toMinorUnits(new BigDecimal("42.50")));
    }

    @Test
    void buildsTransactionInitializeRequest() {
        Map<String, Object> request = PaystackRequestFactory.transactionInitialize(
            "ada@example.com",
            new BigDecimal("12.50"),
            "tx-123",
            "NGN"
        );

        assertEquals("ada@example.com", request.get("email"));
        assertEquals(1250L, request.get("amount"));
        assertEquals("tx-123", request.get("reference"));
        assertEquals("NGN", request.get("currency"));
    }
}
