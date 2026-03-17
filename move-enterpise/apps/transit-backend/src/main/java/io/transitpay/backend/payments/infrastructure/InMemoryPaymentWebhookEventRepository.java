package io.transitpay.backend.payments.infrastructure;

import io.transitpay.backend.payments.application.PaymentWebhookEventRepository;
import io.transitpay.backend.payments.domain.PaymentWebhookEvent;
import java.util.ArrayList;
import java.util.List;
import org.springframework.stereotype.Repository;

@Repository
public class InMemoryPaymentWebhookEventRepository implements PaymentWebhookEventRepository {
    private final List<PaymentWebhookEvent> events = new ArrayList<>();

    @Override
    public PaymentWebhookEvent save(PaymentWebhookEvent event) {
        events.add(event);
        return event;
    }

    @Override
    public List<PaymentWebhookEvent> findAll() {
        return List.copyOf(events);
    }
}
