import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { fareCardTheme } from "./theme";

export type FareCardProps = {
  riderName: string;
  balance: string;
  activeProduct: string;
  routeName: string;
  cardId?: string;
  expiresAt?: string;
  lastTapAt?: string;
  status?: "active" | "low-balance" | "expired";
  onPress?: () => void;
};

const statusPalette = {
  active: {
    label: "Ready to Tap",
    backgroundColor: "#DFF3EA",
    textColor: fareCardTheme.colors.positive
  },
  "low-balance": {
    label: "Top Up Soon",
    backgroundColor: "#F8E1D7",
    textColor: fareCardTheme.colors.warning
  },
  expired: {
    label: "Pass Expired",
    backgroundColor: "#E9E5DC",
    textColor: fareCardTheme.colors.ink
  }
} as const;

export function FareCard({
  riderName,
  balance,
  activeProduct,
  routeName,
  cardId,
  expiresAt,
  lastTapAt,
  status = "active",
  onPress
}: FareCardProps) {
  const palette = statusPalette[status];

  return (
    <Pressable onPress={onPress} style={styles.shadowWrap}>
      <View style={styles.card}>
        <View style={styles.header}>
          <Text style={styles.eyebrow}>TransitPay Wallet</Text>
          <View
            style={[
              styles.statusPill,
              { backgroundColor: palette.backgroundColor }
            ]}
          >
            <Text style={[styles.statusText, { color: palette.textColor }]}>
              {palette.label}
            </Text>
          </View>
        </View>

        <Text style={styles.balanceLabel}>Current balance</Text>
        <Text style={styles.balanceValue}>{balance}</Text>

        <View style={styles.metaGrid}>
          <View style={styles.metaBlock}>
            <Text style={styles.metaLabel}>Rider</Text>
            <Text style={styles.metaValue}>{riderName}</Text>
          </View>
          <View style={styles.metaBlock}>
            <Text style={styles.metaLabel}>Pass</Text>
            <Text style={styles.metaValue}>{activeProduct}</Text>
          </View>
          <View style={styles.metaBlock}>
            <Text style={styles.metaLabel}>Route focus</Text>
            <Text style={styles.metaValue}>{routeName}</Text>
          </View>
          {cardId ? (
            <View style={styles.metaBlock}>
              <Text style={styles.metaLabel}>Card ID</Text>
              <Text style={styles.metaValue}>{cardId}</Text>
            </View>
          ) : null}
          {expiresAt ? (
            <View style={styles.metaBlock}>
              <Text style={styles.metaLabel}>Expires</Text>
              <Text style={styles.metaValue}>{expiresAt}</Text>
            </View>
          ) : null}
          {lastTapAt ? (
            <View style={styles.metaBlock}>
              <Text style={styles.metaLabel}>Last tap</Text>
              <Text style={styles.metaValue}>{lastTapAt}</Text>
            </View>
          ) : null}
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  shadowWrap: {
    borderRadius: fareCardTheme.radius.lg
  },
  card: {
    backgroundColor: fareCardTheme.colors.paper,
    borderRadius: fareCardTheme.radius.lg,
    borderWidth: 1,
    borderColor: fareCardTheme.colors.line,
    padding: fareCardTheme.spacing.lg,
    gap: fareCardTheme.spacing.md
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: fareCardTheme.spacing.sm
  },
  eyebrow: {
    fontSize: 13,
    letterSpacing: 1.2,
    textTransform: "uppercase",
    color: fareCardTheme.colors.muted,
    fontWeight: "700"
  },
  statusPill: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999
  },
  statusText: {
    fontSize: 12,
    fontWeight: "700"
  },
  balanceLabel: {
    fontSize: 14,
    color: fareCardTheme.colors.muted
  },
  balanceValue: {
    fontSize: 34,
    lineHeight: 38,
    fontWeight: "800",
    color: fareCardTheme.colors.ink
  },
  metaGrid: {
    gap: fareCardTheme.spacing.sm
  },
  metaBlock: {
    borderTopWidth: 1,
    borderTopColor: fareCardTheme.colors.line,
    paddingTop: fareCardTheme.spacing.sm
  },
  metaLabel: {
    fontSize: 12,
    textTransform: "uppercase",
    letterSpacing: 1,
    color: fareCardTheme.colors.muted,
    marginBottom: 4
  },
  metaValue: {
    fontSize: 16,
    color: fareCardTheme.colors.ink,
    fontWeight: "600"
  }
});
