package io.transitpay.backend.wallet.application;

import io.transitpay.backend.wallet.domain.WalletSummary;
import org.springframework.stereotype.Service;

@Service
public class WalletQueryService {
    public WalletSummary getSummary(String riderId) {
        if (!"ada".equals(riderId)) {
            throw new IllegalArgumentException("Wallet summary not found for rider");
        }

        return new WalletSummary(
            "ada",
            "Ada N.",
            4250,
            "NGN",
            "7-Day Unlimited",
            14
        );
    }
}
