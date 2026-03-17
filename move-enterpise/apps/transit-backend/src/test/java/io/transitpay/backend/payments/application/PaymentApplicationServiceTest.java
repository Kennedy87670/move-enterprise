package io.transitpay.backend.payments.application;

import io.transitpay.backend.payments.domain.PaymentIntent;
import io.transitpay.backend.payments.domain.PaymentWebhookEvent;
import io.transitpay.backend.payments.infrastructure.InMemoryPaymentIntentRepository;
import io.transitpay.backend.payments.infrastructure.InMemoryPaymentWebhookEventRepository;
import io.transitpay.backend.payments.infrastructure.PaystackPaymentGateway;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

class PaymentApplicationServiceTest {
    @Test
    void initializesPaymentIntentThroughGateway() {
        PaymentApplicationService service = new PaymentApplicationService(
            new PaystackPaymentGateway(),
            new InMemoryPaymentIntentRepository(),
            new InMemoryPaymentWebhookEventRepository()
        );

        PaymentIntent intent = service.createIntent(
            new CreatePaymentIntentCommand("ada@example.com", 4200, "NGN")
        );

        assertEquals("ada@example.com", intent.email());
        assertEquals(4200, intent.amount());
        assertTrue(intent.reference().startsWith("pay_"));
    }

    @Test
    void webhookMarksPaymentAsSucceededAndStoresEvent() {
        PaymentApplicationService service = new PaymentApplicationService(
            new PaystackPaymentGateway(),
            new InMemoryPaymentIntentRepository(),
            new InMemoryPaymentWebhookEventRepository()
        );

        PaymentIntent intent = service.createIntent(
            new CreatePaymentIntentCommand("ada@example.com", 4200, "NGN")
        );
        PaymentWebhookEvent event = service.recordWebhook(
            "paystack",
            "charge.success",
            intent.reference(),
            "{\"reference\":\"" + intent.reference() + "\"}"
        );

        assertEquals("charge.success", event.eventType());
        assertEquals("succeeded", service.getIntent(intent.reference()).status());
    }
}
