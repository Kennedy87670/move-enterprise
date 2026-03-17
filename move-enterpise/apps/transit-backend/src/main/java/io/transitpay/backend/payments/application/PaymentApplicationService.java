package io.transitpay.backend.payments.application;

import io.transitpay.backend.payments.domain.PaymentIntent;
import io.transitpay.backend.payments.domain.PaymentWebhookEvent;
import java.util.List;
import java.util.UUID;
import org.springframework.stereotype.Service;

@Service
public class PaymentApplicationService {
    private final PaymentGateway paymentGateway;
    private final PaymentIntentRepository paymentIntentRepository;
    private final PaymentWebhookEventRepository paymentWebhookEventRepository;

    public PaymentApplicationService(
        PaymentGateway paymentGateway,
        PaymentIntentRepository paymentIntentRepository,
        PaymentWebhookEventRepository paymentWebhookEventRepository
    ) {
        this.paymentGateway = paymentGateway;
        this.paymentIntentRepository = paymentIntentRepository;
        this.paymentWebhookEventRepository = paymentWebhookEventRepository;
    }

    public PaymentIntent createIntent(CreatePaymentIntentCommand command) {
        PaymentIntent intent = paymentGateway.initialize(command);
        return paymentIntentRepository.save(intent);
    }

    public PaymentIntent getIntent(String reference) {
        return paymentIntentRepository.findByReference(reference)
            .orElseThrow(() -> new IllegalArgumentException("Payment intent not found"));
    }

    public List<PaymentWebhookEvent> listWebhookEvents() {
        return paymentWebhookEventRepository.findAll();
    }

    public PaymentWebhookEvent recordWebhook(String provider, String eventType, String reference, String payload) {
        PaymentWebhookEvent event = paymentWebhookEventRepository.save(
            new PaymentWebhookEvent(
                UUID.randomUUID().toString(),
                provider,
                eventType,
                reference,
                payload
            )
        );

        if ("charge.success".equals(eventType) && reference != null && !reference.isBlank()) {
            paymentIntentRepository.findByReference(reference)
                .ifPresent(intent -> paymentIntentRepository.save(intent.withStatus("succeeded")));
        }

        return event;
    }
}
