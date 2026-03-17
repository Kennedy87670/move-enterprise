package io.transitpay.backend.payments.application;

import io.transitpay.backend.payments.domain.PaymentIntent;
import java.util.List;
import java.util.Optional;

public interface PaymentIntentRepository {
    PaymentIntent save(PaymentIntent intent);

    Optional<PaymentIntent> findByReference(String reference);

    List<PaymentIntent> findAll();
}
