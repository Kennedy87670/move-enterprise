import React from "react";
import { StyleSheet, Text, View } from "react-native";

import { fareCardTheme } from "./theme";

export type BalancePillProps = {
  label: string;
  amount: string;
  tone?: "default" | "warning";
};

export function BalancePill({
  label,
  amount,
  tone = "default"
}: BalancePillProps) {
  const warning = tone === "warning";

  return (
    <View
      style={[
        styles.container,
        warning ? styles.warningContainer : styles.defaultContainer
      ]}
    >
      <Text style={styles.label}>{label}</Text>
      <Text style={[styles.amount, warning ? styles.warningText : null]}>
        {amount}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderWidth: 1
  },
  defaultContainer: {
    backgroundColor: "#F7F4EE",
    borderColor: fareCardTheme.colors.line
  },
  warningContainer: {
    backgroundColor: "#FAE7DD",
    borderColor: "#F0B89A"
  },
  label: {
    fontSize: 11,
    textTransform: "uppercase",
    color: fareCardTheme.colors.muted,
    marginBottom: 2
  },
  amount: {
    fontSize: 16,
    fontWeight: "700",
    color: fareCardTheme.colors.ink
  },
  warningText: {
    color: fareCardTheme.colors.warning
  }
});
