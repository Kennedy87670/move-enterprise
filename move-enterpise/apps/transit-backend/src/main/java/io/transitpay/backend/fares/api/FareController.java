package io.transitpay.backend.fares.api;

import io.transitpay.backend.fares.application.FareQuote;
import io.transitpay.backend.fares.application.FareQuoteService;
import io.transitpay.backend.shared.api.ApiEnvelope;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/fares")
public class FareController {
    private final FareQuoteService fareQuoteService;

    public FareController(FareQuoteService fareQuoteService) {
        this.fareQuoteService = fareQuoteService;
    }

    @PostMapping("/quote")
    public ApiEnvelope<FareQuote> quote(@Valid @RequestBody FareQuoteRequest request) {
        return new ApiEnvelope<>(
            fareQuoteService.quote(request.originStopId(), request.destinationStopId())
        );
    }
}
