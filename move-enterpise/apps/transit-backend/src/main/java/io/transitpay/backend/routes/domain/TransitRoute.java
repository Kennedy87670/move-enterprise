package io.transitpay.backend.routes.domain;

import java.util.List;

public record TransitRoute(
    String id,
    String name,
    String mode,
    List<TransitStop> stops
) {
}
