import React from "react";
import { StyleSheet, Text, View } from "react-native";

import { fareCardTheme } from "./theme";

export type RouteStatusCardProps = {
  routeName: string;
  direction: string;
  nextArrival: string;
  platformLabel?: string;
  serviceStatus?: "on-time" | "delayed" | "boarding";
};

const servicePalette = {
  "on-time": {
    badgeText: "On Time",
    backgroundColor: "#DFF3EA",
    textColor: fareCardTheme.colors.positive
  },
  delayed: {
    badgeText: "Delayed",
    backgroundColor: "#FAE7DD",
    textColor: fareCardTheme.colors.warning
  },
  boarding: {
    badgeText: "Boarding",
    backgroundColor: "#EEE3C6",
    textColor: "#805600"
  }
} as const;

export function RouteStatusCard({
  routeName,
  direction,
  nextArrival,
  platformLabel,
  serviceStatus = "on-time"
}: RouteStatusCardProps) {
  const palette = servicePalette[serviceStatus];

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View>
          <Text style={styles.routeName}>{routeName}</Text>
          <Text style={styles.direction}>{direction}</Text>
        </View>
        <View style={[styles.badge, { backgroundColor: palette.backgroundColor }]}>
          <Text style={[styles.badgeText, { color: palette.textColor }]}>
            {palette.badgeText}
          </Text>
        </View>
      </View>
      <View style={styles.footer}>
        <View>
          <Text style={styles.label}>Next arrival</Text>
          <Text style={styles.value}>{nextArrival}</Text>
        </View>
        {platformLabel ? (
          <View>
            <Text style={styles.label}>Platform</Text>
            <Text style={styles.value}>{platformLabel}</Text>
          </View>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: fareCardTheme.radius.md,
    backgroundColor: "#FCF8F0",
    borderWidth: 1,
    borderColor: fareCardTheme.colors.line,
    padding: fareCardTheme.spacing.md,
    gap: fareCardTheme.spacing.md
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: fareCardTheme.spacing.sm
  },
  routeName: {
    fontSize: 20,
    fontWeight: "800",
    color: fareCardTheme.colors.ink
  },
  direction: {
    marginTop: 4,
    fontSize: 13,
    color: fareCardTheme.colors.muted
  },
  badge: {
    alignSelf: "flex-start",
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 8
  },
  badgeText: {
    fontSize: 12,
    fontWeight: "700"
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: fareCardTheme.spacing.md
  },
  label: {
    fontSize: 11,
    textTransform: "uppercase",
    letterSpacing: 1,
    color: fareCardTheme.colors.muted,
    marginBottom: 4
  },
  value: {
    fontSize: 16,
    fontWeight: "700",
    color: fareCardTheme.colors.ink
  }
});
