package io.transitpay.backend.wallet.api;

import io.transitpay.backend.shared.api.ApiEnvelope;
import io.transitpay.backend.wallet.application.WalletQueryService;
import io.transitpay.backend.wallet.domain.WalletSummary;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/wallets")
public class WalletController {
    private final WalletQueryService walletQueryService;

    public WalletController(WalletQueryService walletQueryService) {
        this.walletQueryService = walletQueryService;
    }

    @GetMapping("/{riderId}/summary")
    public ApiEnvelope<WalletSummary> getSummary(@PathVariable String riderId) {
        return new ApiEnvelope<>(walletQueryService.getSummary(riderId));
    }
}
