# `paystack-spring-boot-starter`

This starter provides:

- strongly typed `paystack.*` properties
- a lightweight API client for transaction initialize and verify calls
- request helpers for transaction and customer payloads
- webhook signature verification using HMAC SHA-512
- webhook payload parsing into a small event record

## Configuration

```yaml
paystack:
  secret-key: ${PAYSTACK_SECRET_KEY}
  public-key: ${PAYSTACK_PUBLIC_KEY}
  webhook-secret: ${PAYSTACK_WEBHOOK_SECRET}
```

## Example

```java
@RestController
@RequestMapping("/webhooks/paystack")
class PaystackWebhookController {
    private final PaystackSignatureVerifier verifier;
    private final PaystackWebhookParser parser;

    PaystackWebhookController(
        PaystackSignatureVerifier verifier,
        PaystackWebhookParser parser
    ) {
        this.verifier = verifier;
        this.parser = parser;
    }

    @PostMapping
    ResponseEntity<Void> handle(
        @RequestHeader("x-paystack-signature") String signature,
        @RequestBody String payload
    ) {
        if (!verifier.isValid(payload, signature)) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
        }

        PaystackWebhookEvent event = parser.parse(payload);
        return ResponseEntity.accepted().build();
    }
}
```

## What this starter is for

- bootstrapping Paystack transaction initialize and verify requests
- verifying webhook signatures before processing events
- parsing incoming webhook payloads into a small Java record

## Development

```bash
cd packages/paystack-spring-boot-starter
mvn test
```
