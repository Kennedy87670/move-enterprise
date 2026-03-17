package io.transitpay.backend.payments.application;

import io.transitpay.backend.payments.domain.PaymentIntent;

public interface PaymentGateway {
    PaymentIntent initialize(CreatePaymentIntentCommand command);
}
