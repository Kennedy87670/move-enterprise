package io.transitpay.backend.payments.infrastructure;

import io.transitpay.backend.payments.application.CreatePaymentIntentCommand;
import io.transitpay.backend.payments.application.PaymentGateway;
import io.transitpay.backend.payments.domain.PaymentIntent;
import java.util.UUID;
import org.springframework.stereotype.Component;

@Component
public class PaystackPaymentGateway implements PaymentGateway {
    @Override
    public PaymentIntent initialize(CreatePaymentIntentCommand command) {
        return new PaymentIntent(
            "pay_" + UUID.randomUUID().toString().substring(0, 8),
            command.email(),
            command.amount(),
            command.currency() == null || command.currency().isBlank() ? "NGN" : command.currency(),
            "paystack",
            "initialized"
        );
    }
}
