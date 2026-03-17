package io.transitpay.backend.payments.api;

import io.transitpay.backend.payments.application.CreatePaymentIntentCommand;
import io.transitpay.backend.payments.application.PaymentApplicationService;
import io.transitpay.backend.payments.domain.PaymentIntent;
import io.transitpay.backend.payments.domain.PaymentWebhookEvent;
import io.transitpay.backend.shared.api.ApiEnvelope;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/payments")
public class PaymentsController {
    private final PaymentApplicationService paymentApplicationService;

    public PaymentsController(PaymentApplicationService paymentApplicationService) {
        this.paymentApplicationService = paymentApplicationService;
    }

    @PostMapping("/intents")
    public ApiEnvelope<PaymentIntent> createIntent(
        @Valid @RequestBody CreatePaymentIntentRequest request
    ) {
        PaymentIntent intent = paymentApplicationService.createIntent(
            new CreatePaymentIntentCommand(request.email(), request.amount(), request.currency())
        );

        return new ApiEnvelope<>(intent);
    }

    @GetMapping("/intents/{reference}")
    public ApiEnvelope<PaymentIntent> getIntent(@PathVariable String reference) {
        return new ApiEnvelope<>(paymentApplicationService.getIntent(reference));
    }

    @PostMapping("/webhooks")
    public ApiEnvelope<PaymentWebhookEvent> recordWebhook(
        @Valid @RequestBody PaymentWebhookRequest request
    ) {
        return new ApiEnvelope<>(
            paymentApplicationService.recordWebhook(
                request.provider(),
                request.eventType(),
                request.reference(),
                request.payload()
            )
        );
    }

    @GetMapping("/webhooks")
    public ApiEnvelope<List<PaymentWebhookEvent>> listWebhooks() {
        return new ApiEnvelope<>(paymentApplicationService.listWebhookEvents());
    }
}
