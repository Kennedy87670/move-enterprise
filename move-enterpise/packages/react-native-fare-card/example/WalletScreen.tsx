import React from "react";
import { SafeAreaView, StyleSheet, View } from "react-native";

import {
  BalancePill,
  FareCard,
  RouteStatusCard,
  TripTimeline,
  fareCardTheme
} from "../src";

export function WalletScreen() {
  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.stack}>
        <FareCard
          riderName="Ada N."
          balance="NGN 4,250"
          activeProduct="7-Day Unlimited"
          routeName="Blue Line"
          cardId="TP-4402-188"
          expiresAt="18 Apr 2026"
          lastTapAt="Today, 08:14"
          status="active"
        />
        <View style={styles.row}>
          <BalancePill label="Stored value" amount="NGN 1,200" />
          <BalancePill label="Low balance" amount="NGN 300" tone="warning" />
        </View>
        <RouteStatusCard
          routeName="Blue Line"
          direction="Westbound to Marina"
          nextArrival="4 min"
          platformLabel="Platform 2"
          serviceStatus="boarding"
        />
        <TripTimeline
          items={[
            { id: "1", stopName: "Mile 2", timeLabel: "08:00", state: "completed" },
            { id: "2", stopName: "Orile", timeLabel: "08:09", state: "current" },
            { id: "3", stopName: "Marina", timeLabel: "08:24", state: "upcoming" }
          ]}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#F0EBE0",
    padding: fareCardTheme.spacing.md
  },
  stack: {
    gap: fareCardTheme.spacing.md
  },
  row: {
    gap: fareCardTheme.spacing.sm
  }
});
