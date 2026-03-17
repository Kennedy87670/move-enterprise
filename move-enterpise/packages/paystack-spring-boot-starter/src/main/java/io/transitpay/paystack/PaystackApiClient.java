package io.transitpay.paystack;

import java.util.Map;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.client.RestClient;

public class PaystackApiClient {
    private final RestClient restClient;

    public PaystackApiClient(PaystackProperties properties) {
        this.restClient = RestClient.builder()
            .baseUrl(properties.getBaseUrl())
            .defaultHeader(HttpHeaders.AUTHORIZATION, "Bearer " + properties.getSecretKey())
            .defaultHeader(HttpHeaders.CONTENT_TYPE, MediaType.APPLICATION_JSON_VALUE)
            .build();
    }

    public ResponseEntity<String> initializeTransaction(Map<String, Object> request) {
        return restClient.post()
            .uri("/transaction/initialize")
            .body(request)
            .retrieve()
            .toEntity(String.class);
    }

    public ResponseEntity<String> verifyTransaction(String reference) {
        return restClient.get()
            .uri("/transaction/verify/{reference}", reference)
            .retrieve()
            .toEntity(String.class);
    }

    public ResponseEntity<String> createCustomer(Map<String, Object> request) {
        return restClient.post()
            .uri("/customer")
            .body(request)
            .retrieve()
            .toEntity(String.class);
    }

    public ResponseEntity<String> listBanks(String countryCode) {
        return restClient.get()
            .uri(uriBuilder -> uriBuilder
                .path("/bank")
                .queryParam("country", countryCode)
                .build())
            .retrieve()
            .toEntity(String.class);
    }
}
