import React, { useMemo, useState } from "react";
import { Pressable, SafeAreaView, ScrollView, StyleSheet, Text, View } from "react-native";
import { StatusBar } from "expo-status-bar";

import {
  BalancePill,
  FareCard,
  RouteStatusCard,
  TripTimeline,
  fareCardTheme
} from "@transitpay/react-native-fare-card";

export default function HomeScreen() {
  const [scenario, setScenario] = useState<"active" | "low-balance" | "expired">("active");
  const scenarioConfig = useMemo(() => {
    if (scenario === "low-balance") {
      return {
        balance: "NGN 300",
        activeProduct: "Stored Value",
        status: "low-balance" as const,
        routeStatus: "delayed" as const
      };
    }

    if (scenario === "expired") {
      return {
        balance: "NGN 0",
        activeProduct: "Pass Expired",
        status: "expired" as const,
        routeStatus: "on-time" as const
      };
    }

    return {
      balance: "NGN 4,250",
      activeProduct: "7-Day Unlimited",
      status: "active" as const,
      routeStatus: "boarding" as const
    };
  }, [scenario]);

  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={styles.kicker}>TransitPay Expo Demo</Text>
          <Text style={styles.title}>Fare Card Components</Text>
        </View>

        <View style={styles.scenarioRow}>
          {(["active", "low-balance", "expired"] as const).map((item) => (
            <Pressable
              key={item}
              onPress={() => setScenario(item)}
              style={[
                styles.scenarioChip,
                scenario === item ? styles.scenarioChipActive : null
              ]}
            >
              <Text
                style={[
                  styles.scenarioChipText,
                  scenario === item ? styles.scenarioChipTextActive : null
                ]}
              >
                {item}
              </Text>
            </Pressable>
          ))}
        </View>

        <FareCard
          riderName="Ada N."
          balance={scenarioConfig.balance}
          activeProduct={scenarioConfig.activeProduct}
          routeName="Blue Line"
          cardId="TP-4402-188"
          expiresAt="18 Apr 2026"
          lastTapAt="Today, 08:14"
          status={scenarioConfig.status}
        />

        <View style={styles.row}>
          <BalancePill label="Stored value" amount="NGN 1,200" />
          <BalancePill label="Trips this week" amount="14 rides" />
          <BalancePill label="Low balance" amount="NGN 300" tone="warning" />
        </View>

        <RouteStatusCard
          routeName="Blue Line"
          direction="Westbound to Marina"
          nextArrival="4 min"
          platformLabel="Platform 2"
          serviceStatus={scenarioConfig.routeStatus}
        />

        <TripTimeline
          title="Recent trip"
          items={[
            { id: "1", stopName: "Mile 2", timeLabel: "08:00", state: "completed" },
            { id: "2", stopName: "Orile", timeLabel: "08:09", state: "current" },
            { id: "3", stopName: "Marina", timeLabel: "08:24", state: "upcoming" }
          ]}
        />

        <View style={styles.activityCard}>
          <Text style={styles.activityTitle}>Wallet activity</Text>
          <Text style={styles.activityItem}>Top up via Paystack: NGN 5,000</Text>
          <Text style={styles.activityItem}>Tap in at Mile 2: NGN 300</Text>
          <Text style={styles.activityItem}>Transfer to Ferry Link: NGN 150</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#ECE4D5",
    padding: fareCardTheme.spacing.md
  },
  content: {
    gap: fareCardTheme.spacing.md,
    paddingBottom: fareCardTheme.spacing.lg
  },
  header: {
    marginTop: fareCardTheme.spacing.md,
    gap: 6
  },
  kicker: {
    textTransform: "uppercase",
    letterSpacing: 1.4,
    color: "#8A5A1D",
    fontSize: 12,
    fontWeight: "700"
  },
  title: {
    color: fareCardTheme.colors.ink,
    fontSize: 32,
    fontWeight: "800"
  },
  row: {
    gap: fareCardTheme.spacing.sm
  },
  scenarioRow: {
    flexDirection: "row",
    gap: fareCardTheme.spacing.sm
  },
  scenarioChip: {
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 10,
    backgroundColor: "#F7F2E8",
    borderWidth: 1,
    borderColor: "#D2C6AF"
  },
  scenarioChipActive: {
    backgroundColor: "#D96C06",
    borderColor: "#D96C06"
  },
  scenarioChipText: {
    textTransform: "capitalize",
    color: fareCardTheme.colors.ink,
    fontWeight: "700"
  },
  scenarioChipTextActive: {
    color: "#FFF7EE"
  },
  activityCard: {
    borderRadius: fareCardTheme.radius.md,
    backgroundColor: "#FBF6ED",
    borderWidth: 1,
    borderColor: fareCardTheme.colors.line,
    padding: fareCardTheme.spacing.md,
    gap: 8
  },
  activityTitle: {
    fontSize: 16,
    fontWeight: "800",
    color: fareCardTheme.colors.ink
  },
  activityItem: {
    fontSize: 14,
    color: fareCardTheme.colors.muted
  }
});
