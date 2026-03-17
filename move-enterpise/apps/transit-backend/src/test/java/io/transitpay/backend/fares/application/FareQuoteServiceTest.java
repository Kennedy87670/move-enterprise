package io.transitpay.backend.fares.application;

import io.transitpay.backend.routes.application.RouteQueryService;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;

class FareQuoteServiceTest {
    @Test
    void quotesFareAcrossKnownStops() {
        FareQuoteService service = new FareQuoteService(new RouteQueryService());

        FareQuote quote = service.quote("mile-2", "marina");

        assertEquals("NGN", quote.currency());
        assertEquals(250, quote.amount());
    }
}
