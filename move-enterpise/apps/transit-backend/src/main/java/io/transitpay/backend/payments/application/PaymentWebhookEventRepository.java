package io.transitpay.backend.payments.application;

import io.transitpay.backend.payments.domain.PaymentWebhookEvent;
import java.util.List;

public interface PaymentWebhookEventRepository {
    PaymentWebhookEvent save(PaymentWebhookEvent event);

    List<PaymentWebhookEvent> findAll();
}
