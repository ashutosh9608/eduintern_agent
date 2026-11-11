// src/feature/agent/components/AgentStatCard.tsx

import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { useTheme } from "../../../hooks/useTheme";

export type StatColor = "blue" | "green" | "purple" | "orange";

interface AgentStatCardProps {
  title: string;
  value: string | number;
  description: string;
  icon: React.ReactNode;
  color?: StatColor;
}

export function AgentStatCard({
  title,
  value,
  description,
  icon,
  color = "blue",
}: AgentStatCardProps) {
  const { colors, isDark } = useTheme();

  const colorMap = {
    blue: {
      bg: isDark ? "#1E3A8A20" : "#EFF6FF",
      border: isDark ? "#1E40AF40" : "#BFDBFE",
      accent: "#2563EB",
    },
    green: {
      bg: isDark ? "#064E3B20" : "#ECFDF5",
      border: isDark ? "#04785740" : "#A7F3D0",
      accent: "#10B981",
    },
    purple: {
      bg: isDark ? "#4C1D9520" : "#F5F3FF",
      border: isDark ? "#6D28D940" : "#DDD6FE",
      accent: "#8B5CF6",
    },
    orange: {
      bg: isDark ? "#7C2D1220" : "#FFF7ED",
      border: isDark ? "#C2410C40" : "#FED7AA",
      accent: "#F97316",
    },
  };

  const scheme = colorMap[color];

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: scheme.bg,
          borderColor: scheme.border,
        },
      ]}
    >
      <View style={styles.topRow}>
        <View style={styles.textContainer}>
          <Text style={[styles.title, { color: colors.textSecondary }]}>
            {title}
          </Text>
          <Text style={[styles.value, { color: scheme.accent }]}>
            {value}
          </Text>
        </View>
        <View
          style={[
            styles.iconWrapper,
            { backgroundColor: scheme.accent + "18" },
          ]}
        >
          {icon}
        </View>
      </View>
      <Text style={[styles.desc, { color: colors.textTertiary }]}>
        {description}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    flex: 1,
    minWidth: 150,
  },
  topRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    marginBottom: 6,
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontSize: 12,
    fontWeight: "600",
    marginBottom: 4,
  },
  value: {
    fontSize: 22,
    fontWeight: "800",
  },
  iconWrapper: {
    width: 38,
    height: 38,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 8,
  },
  desc: {
    fontSize: 11,
    fontWeight: "500",
  },
});

export default AgentStatCard;
