// src/feature/agent/screens/AgentProfileScreen.tsx

import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  Alert,
  Image,
} from "react-native";
import {
  User,
  Mail,
  Shield,
  DollarSign,
  Moon,
  LogOut,
  CheckCircle2,
  TrendingUp,
  Award,
} from "lucide-react-native";
import { useTheme } from "../../../hooks/useTheme";
import { useAuth } from "../../auth/hook/useAuth";
import { useAgentDashboard } from "../hooks/useAgentDashboard";
import { AgentHeader } from "../components/AgentHeader";
import { Images } from "../../../constants/images";

export function AgentProfileScreen() {
  const { colors, isDark, toggleTheme } = useTheme();
  const { currentUser, logout, isLogoutLoading } = useAuth();
  const { agent, stats } = useAgentDashboard();

  const handleLogout = () => {
    Alert.alert(
      "Confirm Sign Out",
      "Are you sure you want to sign out of the Agent Portal?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Sign Out",
          style: "destructive",
          onPress: logout,
        },
      ]
    );
  };

  const name = agent?.fullName || currentUser?.fullName || "Agent";
  const email = agent?.email || currentUser?.email || "—";
  const agentCode = agent?.agentCode || currentUser?.agentCode || "—";
  const commissionRate = agent?.commissionRate || currentUser?.commissionRate || 0;
  const initial = name.trim().charAt(0).toUpperCase();

  const totalEarned = stats?.totalCommissionEarned ?? agent?.totalCommissionEarned ?? 0;
  const totalPaid = stats?.totalCommissionPaid ?? agent?.totalCommissionPaid ?? 0;
  const availablePayout = Math.max(0, totalEarned - totalPaid);

  return (
    <View style={[styles.container, { backgroundColor: colors.bgPrimary }]}>
      <AgentHeader showBack={true} />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* HERO CARD */}
        <View
          style={[
            styles.heroCard,
            {
              backgroundColor: colors.bgCard,
              borderColor: colors.borderPrimary,
            },
          ]}
        >
          <View
            style={[
              styles.avatarCircle,
              { backgroundColor: colors.primary },
            ]}
          >
            <Text style={styles.avatarInitial}>{initial}</Text>
          </View>

          <Text style={[styles.profileName, { color: colors.textPrimary }]}>
            {name}
          </Text>
          <Text style={[styles.profileRole, { color: colors.textTertiary }]}>
            Agent Partner • EduIntern LMS
          </Text>

          <View style={styles.statusBadge}>
            <CheckCircle2 size={13} color="#10B981" />
            <Text style={styles.statusText}>Active Account</Text>
          </View>
        </View>

        {/* ACCOUNT INFORMATION */}
        <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>
          Account Details
        </Text>

        <View
          style={[
            styles.card,
            {
              backgroundColor: colors.bgCard,
              borderColor: colors.borderPrimary,
            },
          ]}
        >
          <View style={styles.row}>
            <View style={[styles.iconBox, { backgroundColor: colors.primary + "12" }]}>
              <User size={16} color={colors.primary} />
            </View>
            <View style={styles.rowText}>
              <Text style={[styles.rowLabel, { color: colors.textTertiary }]}>Full Name</Text>
              <Text style={[styles.rowValue, { color: colors.textPrimary }]}>{name}</Text>
            </View>
          </View>

          <View style={[styles.divider, { backgroundColor: colors.borderPrimary }]} />

          <View style={styles.row}>
            <View style={[styles.iconBox, { backgroundColor: colors.primary + "12" }]}>
              <Mail size={16} color={colors.primary} />
            </View>
            <View style={styles.rowText}>
              <Text style={[styles.rowLabel, { color: colors.textTertiary }]}>Email Address</Text>
              <Text style={[styles.rowValue, { color: colors.textPrimary }]}>{email}</Text>
            </View>
          </View>

          <View style={[styles.divider, { backgroundColor: colors.borderPrimary }]} />

          <View style={styles.row}>
            <View style={[styles.iconBox, { backgroundColor: colors.primary + "12" }]}>
              <Shield size={16} color={colors.primary} />
            </View>
            <View style={styles.rowText}>
              <Text style={[styles.rowLabel, { color: colors.textTertiary }]}>Referral Code</Text>
              <Text style={[styles.rowValue, { color: colors.primary, fontWeight: "700" }]}>
                {agentCode}
              </Text>
            </View>
          </View>

          <View style={[styles.divider, { backgroundColor: colors.borderPrimary }]} />

          <View style={styles.row}>
            <View style={[styles.iconBox, { backgroundColor: "#10B98118" }]}>
              <DollarSign size={16} color="#10B981" />
            </View>
            <View style={styles.rowText}>
              <Text style={[styles.rowLabel, { color: colors.textTertiary }]}>Commission Rate</Text>
              <Text style={[styles.rowValue, { color: "#10B981", fontWeight: "700" }]}>
                ₹{commissionRate} per paid referral
              </Text>
            </View>
          </View>
        </View>

        {/* EARNINGS OVERVIEW */}
        <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>
          Earnings Overview
        </Text>

        <View
          style={[
            styles.card,
            {
              backgroundColor: colors.bgCard,
              borderColor: colors.borderPrimary,
            },
          ]}
        >
          <View style={styles.row}>
            <View style={[styles.iconBox, { backgroundColor: "#8B5CF618" }]}>
              <TrendingUp size={16} color="#8B5CF6" />
            </View>
            <View style={styles.rowText}>
              <Text style={[styles.rowLabel, { color: colors.textTertiary }]}>Total Commission Earned</Text>
              <Text style={[styles.rowValue, { color: colors.textPrimary }]}>₹{totalEarned}</Text>
            </View>
          </View>

          <View style={[styles.divider, { backgroundColor: colors.borderPrimary }]} />

          <View style={styles.row}>
            <View style={[styles.iconBox, { backgroundColor: "#F9731618" }]}>
              <DollarSign size={16} color="#F97316" />
            </View>
            <View style={styles.rowText}>
              <Text style={[styles.rowLabel, { color: colors.textTertiary }]}>Total Paid Out</Text>
              <Text style={[styles.rowValue, { color: colors.textPrimary }]}>₹{totalPaid}</Text>
            </View>
          </View>

          <View style={[styles.divider, { backgroundColor: colors.borderPrimary }]} />

          <View style={styles.row}>
            <View style={[styles.iconBox, { backgroundColor: "#10B98118" }]}>
              <Award size={16} color="#10B981" />
            </View>
            <View style={styles.rowText}>
              <Text style={[styles.rowLabel, { color: "#10B981", fontWeight: "700" }]}>Available for Payout</Text>
              <Text style={[styles.rowValue, { color: "#10B981", fontWeight: "800", fontSize: 16 }]}>
                ₹{availablePayout}
              </Text>
            </View>
          </View>
        </View>

        {/* PREFERENCES */}
        <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>
          Preferences
        </Text>

        <View
          style={[
            styles.card,
            {
              backgroundColor: colors.bgCard,
              borderColor: colors.borderPrimary,
            },
          ]}
        >
          <View style={styles.preferenceRow}>
            <View style={styles.preferenceLeft}>
              <View style={[styles.iconBox, { backgroundColor: colors.primary + "12" }]}>
                <Moon size={16} color={colors.primary} />
              </View>
              <View>
                <Text style={[styles.rowValue, { color: colors.textPrimary }]}>
                  Dark Mode
                </Text>
                <Text style={[styles.rowLabel, { color: colors.textTertiary }]}>
                  Toggle light or dark theme
                </Text>
              </View>
            </View>

            <Switch
              value={isDark}
              onValueChange={toggleTheme}
              trackColor={{ false: colors.borderPrimary, true: colors.primary }}
              thumbColor="#FFFFFF"
            />
          </View>
        </View>

        {/* LOGOUT BUTTON */}
        <TouchableOpacity
          style={[styles.logoutBtn, { borderColor: colors.danger }]}
          onPress={handleLogout}
          disabled={isLogoutLoading}
          activeOpacity={0.8}
        >
          <LogOut size={18} color={colors.danger} />
          <Text style={[styles.logoutText, { color: colors.danger }]}>
            {isLogoutLoading ? "Signing Out..." : "Sign Out of Agent Portal"}
          </Text>
        </TouchableOpacity>

        {/* BRAND FOOTER */}
        <View style={styles.brandFooter}>
          <Image
            source={Images.headerLogo}
            style={styles.footerLogo}
            resizeMode="contain"
          />
          <Text style={[styles.footerText, { color: colors.textTertiary }]}>
            EduIntern UGC Internship LMS • Agent Portal
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 90,
  },
  heroCard: {
    borderRadius: 20,
    borderWidth: 1,
    padding: 24,
    alignItems: "center",
    marginBottom: 24,
  },
  avatarCircle: {
    width: 76,
    height: 76,
    borderRadius: 38,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  avatarInitial: {
    color: "#FFFFFF",
    fontSize: 32,
    fontWeight: "800",
  },
  profileName: {
    fontSize: 20,
    fontWeight: "800",
    marginBottom: 4,
  },
  profileRole: {
    fontSize: 13,
    marginBottom: 10,
  },
  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#10B98115",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 16,
    gap: 6,
  },
  statusText: {
    color: "#10B981",
    fontSize: 12,
    fontWeight: "700",
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: "700",
    marginBottom: 10,
  },
  card: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 16,
    marginBottom: 20,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 4,
  },
  iconBox: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  rowText: {
    flex: 1,
  },
  rowLabel: {
    fontSize: 11,
    marginBottom: 2,
  },
  rowValue: {
    fontSize: 14,
    fontWeight: "600",
  },
  divider: {
    height: 1,
    marginVertical: 10,
  },
  preferenceRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  preferenceLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    flex: 1,
  },
  logoutBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1.5,
    borderRadius: 14,
    paddingVertical: 14,
    gap: 8,
    marginTop: 12,
    marginBottom: 24,
  },
  logoutText: {
    fontSize: 15,
    fontWeight: "700",
  },
  brandFooter: {
    alignItems: "center",
    marginBottom: 20,
    gap: 6,
  },
  footerLogo: {
    width: 160,
    height: 42,
  },
  footerText: {
    fontSize: 11,
    fontWeight: "500",
  },
});

export default AgentProfileScreen;
