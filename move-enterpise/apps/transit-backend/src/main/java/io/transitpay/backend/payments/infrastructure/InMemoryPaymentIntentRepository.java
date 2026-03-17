package io.transitpay.backend.payments.infrastructure;

import io.transitpay.backend.payments.application.PaymentIntentRepository;
import io.transitpay.backend.payments.domain.PaymentIntent;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import org.springframework.stereotype.Repository;

@Repository
public class InMemoryPaymentIntentRepository implements PaymentIntentRepository {
    private final Map<String, PaymentIntent> intents = new LinkedHashMap<>();

    @Override
    public PaymentIntent save(PaymentIntent intent) {
        intents.put(intent.reference(), intent);
        return intent;
    }

    @Override
    public Optional<PaymentIntent> findByReference(String reference) {
        return Optional.ofNullable(intents.get(reference));
    }

    @Override
    public List<PaymentIntent> findAll() {
        return new ArrayList<>(intents.values());
    }
}
