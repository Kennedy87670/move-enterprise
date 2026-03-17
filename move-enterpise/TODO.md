# TransitPay Build Todo

This file tracks the three applications feature by feature.

## 1. Route Utils Vite App

### Done
- demo app bootstrapped with Vite
- shortest path display
- interchange display
- route utility package with path, fare, and summary helpers

### Next
- interactive origin/destination selector
- live fare quote and network summary panel
- nearest-stop lookup from sample coordinates
- richer sample networks and route filtering
- map or topology visualization

## 2. Fare Card Expo App

### Done
- fare card, balance pill, route status, and trip timeline components
- Expo demo app wired to the component package

### Next
- scenario switcher for active, low-balance, and expired states
- wallet summary section with stored value and pass usage
- route activity feed
- component docs and screenshots
- component tests

## 3. Transit Backend Modular Monolith

### Done
- `routes`, `fares`, `payments`, and `shared` modules
- route listing endpoint
- fare quote endpoint
- payment intent endpoint

### Next
- route planning endpoint
- wallet summary module and API
- payment webhook intake module
- in-memory repositories per module, then persistence adapters
- API integration tests

## Delivery Order

1. Interactive route planner in the Vite app
2. Scenario-driven wallet screen in the Expo app
3. Route planning and wallet summary in the backend
4. Webhook processing and persistence seams in the backend
5. Packaging and publish polish for OSS release
