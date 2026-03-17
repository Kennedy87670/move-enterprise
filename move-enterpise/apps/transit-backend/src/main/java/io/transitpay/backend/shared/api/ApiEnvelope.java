package io.transitpay.backend.shared.api;

public record ApiEnvelope<T>(
    T data
) {
}
