# `@transitpay/react-native-fare-card`

A small React Native component package for fare balance and pass presentation.

## Example

```tsx
import { FareCard } from "@transitpay/react-native-fare-card";

export function WalletScreen() {
  return (
    <FareCard
      riderName="Ada N."
      balance="NGN 4,250"
      activeProduct="7-Day Unlimited"
      routeName="Blue Line"
      status="active"
    />
  );
}
```

## Included components

- `FareCard` for balance and active pass display
- `BalancePill` for compact balance or fare state summaries
- `fareCardTheme` for visual tokens

## Development

```bash
npm install
npx tsc -p packages/react-native-fare-card/tsconfig.json --noEmit
npm --workspace @transitpay/react-native-fare-card test
```

For a runnable demo, use the Expo app in [apps/fare-card-expo-demo](/Users/user/Documents/codes-work/mine/transitPay/move-enterpise/apps/fare-card-expo-demo).

## Screenshots

Screenshot generation is intended to come from the Expo demo app so the package visuals stay tied to real component states. The current repo is prepared for that flow, but screenshots have not been committed yet.
