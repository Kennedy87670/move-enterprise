# Transit Backend

This app turns the backend into a modular monolith with clear module boundaries:

- `routes`: route catalog and query endpoints
- `fares`: fare quote logic
- `payments`: payment intent orchestration
- `shared`: API envelope and cross-cutting exception handling

## Run

```bash
cd apps/transit-backend
mvn spring-boot:run
```

## Example endpoints

- `GET /api/routes`
- `GET /api/routes/{routeId}`
- `POST /api/fares/quote`
- `POST /api/payments/intents`
- `GET /api/payments/intents/{reference}`
- `POST /api/payments/webhooks`
- `GET /api/payments/webhooks`
