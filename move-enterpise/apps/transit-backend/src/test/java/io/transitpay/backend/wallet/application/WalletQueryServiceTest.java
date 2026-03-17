package io.transitpay.backend.wallet.application;

import io.transitpay.backend.wallet.domain.WalletSummary;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;

class WalletQueryServiceTest {
    @Test
    void returnsWalletSummaryForKnownRider() {
        WalletQueryService service = new WalletQueryService();

        WalletSummary summary = service.getSummary("ada");

        assertEquals("Ada N.", summary.riderName());
        assertEquals(4250, summary.storedValue());
    }
}
