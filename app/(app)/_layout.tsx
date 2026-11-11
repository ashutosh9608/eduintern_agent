// app/(app)/_layout.tsx

import React from "react";
import { View, StyleSheet } from "react-native";
import { Stack } from "expo-router";
import { AgentBottomNav } from "../../src/feature/agent/components/AgentBottomNav";

export default function AppLayout() {
  return (
    <View style={styles.container}>
      <Stack
        screenOptions={{
          headerShown: false,
          animation: "slide_from_right",
        }}
      >
        <Stack.Screen name="dashboard" />
        <Stack.Screen name="students" />
        <Stack.Screen name="profile" />
      </Stack>
      <AgentBottomNav />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
