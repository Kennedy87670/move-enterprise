package io.transitpay.paystack;

import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.boot.autoconfigure.AutoConfiguration;
import org.springframework.boot.context.properties.EnableConfigurationProperties;
import org.springframework.context.annotation.Bean;

@AutoConfiguration
@EnableConfigurationProperties(PaystackProperties.class)
public class PaystackAutoConfiguration {
    @Bean
    public PaystackApiClient paystackApiClient(PaystackProperties properties) {
        return new PaystackApiClient(properties);
    }

    @Bean
    public PaystackSignatureVerifier paystackSignatureVerifier(PaystackProperties properties) {
        return new PaystackSignatureVerifier(properties);
    }

    @Bean
    public PaystackWebhookParser paystackWebhookParser(ObjectMapper objectMapper) {
        return new PaystackWebhookParser(objectMapper);
    }
}
