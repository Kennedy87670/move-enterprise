# TransitPay Open Source Incubator

This repository packages three TransitPay-adjacent OSS candidates into one incubator repo so they can be developed, tested, and split into standalone repositories later.

## Packages

### `packages/transit-route-utils`
A small JavaScript utility library for route normalization, stop lookups, adjacency graph creation, and path discovery across transit networks.

### `packages/react-native-fare-card`
A React Native UI package for fare balances, transit pass cards, and route status indicators.

### `packages/paystack-spring-boot-starter`
A Spring Boot starter for Paystack API access, webhook signature verification, and event deserialization.

## Why this shape

These are coherent public-facing pieces of TransitPay:

- a frontend-facing transit UI kit
- a backend-facing Nigerian payments integration
- a domain utility package for route operations

If any package gains traction, it can be split into its own repo with minimal cleanup.

## Layout

```text
apps/
  fare-card-expo-demo/
  route-utils-vite-demo/
  transit-backend/
packages/
  react-native-fare-card/
  transit-route-utils/
  paystack-spring-boot-starter/
```

## Local checks

```bash
npm run check
```

The route utility package is fully testable with the stock Node runtime in this repo.
The React Native and Spring Boot packages include package metadata, demos, and CI-oriented project files, but still need dependency installation in a real package publishing flow.

## Stack

- `transit-route-utils`: library package with a Vite demo app
- `react-native-fare-card`: component package with an Expo demo app
- `paystack-spring-boot-starter`: Java 17 Maven package
- `transit-backend`: Java 17 Spring Boot modular monolith app

## Next steps

1. Publish `transit-route-utils` first. It has the lowest integration friction.
2. Extract screenshots and a Storybook/Expo example for the fare card package.
3. Add a sample Spring Boot demo app that receives Paystack webhooks end to end.
