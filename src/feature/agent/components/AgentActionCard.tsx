// src/feature/agent/components/AgentActionCard.tsx

import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useTheme } from "../../../hooks/useTheme";

interface AgentActionCardProps {
  title: string;
  description: string;
  icon: string;
  buttonText: string;
  onPress: () => void;
}

export function AgentActionCard({
  title,
  description,
  icon,
  buttonText,
  onPress,
}: AgentActionCardProps) {
  const { colors } = useTheme();

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: colors.bgCard,
          borderColor: colors.borderPrimary,
        },
      ]}
    >
      <View style={styles.topRow}>
        <Text style={styles.emojiIcon}>{icon}</Text>
        <View style={styles.textContainer}>
          <Text style={[styles.title, { color: colors.textPrimary }]}>
            {title}
          </Text>
          <Text style={[styles.desc, { color: colors.textTertiary }]}>
            {description}
          </Text>
        </View>
      </View>

      <TouchableOpacity
        style={[styles.button, { backgroundColor: colors.primary }]}
        onPress={onPress}
        activeOpacity={0.8}
      >
        <Text style={styles.buttonText}>{buttonText}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    marginBottom: 12,
  },
  topRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 12,
    gap: 12,
  },
  emojiIcon: {
    fontSize: 26,
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontSize: 14,
    fontWeight: "700",
    marginBottom: 3,
  },
  desc: {
    fontSize: 12,
    lineHeight: 16,
  },
  button: {
    paddingVertical: 9,
    paddingHorizontal: 14,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontWeight: "600",
  },
});

export default AgentActionCard;
