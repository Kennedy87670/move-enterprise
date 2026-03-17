import React from "react";
import { StyleSheet, Text, View } from "react-native";

import { fareCardTheme } from "./theme";

export type TripTimelineItem = {
  id: string;
  stopName: string;
  timeLabel: string;
  state?: "completed" | "current" | "upcoming";
};

export type TripTimelineProps = {
  title?: string;
  items: TripTimelineItem[];
};

export function TripTimeline({
  title = "Trip progress",
  items
}: TripTimelineProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{title}</Text>
      <View style={styles.list}>
        {items.map((item) => {
          const state = item.state ?? "upcoming";
          return (
            <View key={item.id} style={styles.row}>
              <View
                style={[
                  styles.dot,
                  state === "completed"
                    ? styles.dotCompleted
                    : state === "current"
                      ? styles.dotCurrent
                      : styles.dotUpcoming
                ]}
              />
              <View style={styles.content}>
                <Text style={styles.stopName}>{item.stopName}</Text>
                <Text style={styles.timeLabel}>{item.timeLabel}</Text>
              </View>
            </View>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: fareCardTheme.radius.md,
    backgroundColor: "#F7F3EA",
    borderWidth: 1,
    borderColor: fareCardTheme.colors.line,
    padding: fareCardTheme.spacing.md
  },
  title: {
    fontSize: 16,
    fontWeight: "800",
    color: fareCardTheme.colors.ink,
    marginBottom: fareCardTheme.spacing.sm
  },
  list: {
    gap: fareCardTheme.spacing.sm
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: fareCardTheme.spacing.sm
  },
  dot: {
    width: 12,
    height: 12,
    borderRadius: 999
  },
  dotCompleted: {
    backgroundColor: fareCardTheme.colors.positive
  },
  dotCurrent: {
    backgroundColor: fareCardTheme.colors.accent
  },
  dotUpcoming: {
    backgroundColor: "#D8D1C3"
  },
  content: {
    flex: 1,
    borderBottomWidth: 1,
    borderBottomColor: "#E6DED0",
    paddingBottom: 10
  },
  stopName: {
    fontSize: 15,
    fontWeight: "700",
    color: fareCardTheme.colors.ink
  },
  timeLabel: {
    marginTop: 2,
    fontSize: 13,
    color: fareCardTheme.colors.muted
  }
});
