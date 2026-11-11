// src/feature/agent/screens/AgentDashboardScreen.tsx

import React, { useCallback } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  RefreshControl,
  TouchableOpacity,
  Share,
  Platform,
} from "react-native";
import { useRouter } from "expo-router";
import {
  Users,
  DollarSign,
  TrendingUp,
  Copy,
  Share2,
  CheckCircle,
  Activity,
  ShieldCheck,
} from "lucide-react-native";
import { useTheme } from "../../../hooks/useTheme";
import { useFeedback } from "../../../hooks/useFeedback";
import { useAgentDashboard } from "../hooks/useAgentDashboard";
import { AgentHeader } from "../components/AgentHeader";
import { AgentStatCard } from "../components/AgentStatCard";
import { AgentActionCard } from "../components/AgentActionCard";

export function AgentDashboardScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { showSuccess, showError } = useFeedback();
  const { agent, stats, isFetching, refetch } = useAgentDashboard();

  const referralCode = agent?.agentCode || "AGENT";
  const referralLink = `https://eduintern.in/register?ref=${referralCode}`;
  const commissionRate = agent?.commissionRate || 0;

  const handleCopyLink = useCallback(async () => {
    try {
      if (Platform.OS === "web" && typeof navigator !== "undefined" && (navigator as any)?.clipboard) {
        await (navigator as any).clipboard.writeText(referralLink);
        showSuccess("Referral link copied to clipboard!");
      } else {
        await Share.share({
          message: referralLink,
        });
      }
    } catch {
      showError("Could not copy or share link.");
    }
  }, [referralLink, showSuccess, showError]);

  const handleShareLink = useCallback(async () => {
    try {
      await Share.share({
        title: "Join EduIntern Internship Program",
        message: `Join the EduIntern UGC Internship program and gain verified industry experience! Register with my referral link: ${referralLink}`,
        url: referralLink,
      });
    } catch (e) {
      console.log("Share error:", e);
    }
  }, [referralLink]);

  const totalEarned = stats?.totalCommissionEarned ?? agent?.totalCommissionEarned ?? 0;
  const totalPaid = stats?.totalCommissionPaid ?? agent?.totalCommissionPaid ?? 0;
  const availablePayout = Math.max(0, totalEarned - totalPaid);

  return (
    <View style={[styles.container, { backgroundColor: colors.bgPrimary }]}>
      <AgentHeader />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl
            refreshing={isFetching}
            onRefresh={refetch}
            colors={[colors.primary]}
            tintColor={colors.primary}
          />
        }
        showsVerticalScrollIndicator={false}
      >
        {/* WELCOME BANNER */}
        <View style={styles.welcomeSection}>
          <Text style={[styles.welcomeTitle, { color: colors.textPrimary }]}>
            Agent Dashboard 👨‍💼
          </Text>
          <Text style={[styles.welcomeSub, { color: colors.textTertiary }]}>
            Welcome back, {agent?.fullName || "Agent"}. Manage your referrals and commissions.
          </Text>
        </View>

        {/* REFERRAL LINK CARD */}
        <View style={[styles.referralCard, { backgroundColor: colors.primary }]}>
          <View style={styles.referralBadge}>
            <Text style={styles.referralBadgeText}>PROMOTER PROGRAM</Text>
          </View>
          <Text style={styles.referralTitle}>Your Referral Link</Text>
          <Text style={styles.referralDesc}>
            Share this link to earn ₹{commissionRate} for every paid registration
          </Text>

          <View style={styles.urlBox}>
            <Text style={styles.urlText} numberOfLines={1}>
              {referralLink}
            </Text>
          </View>

          <View style={styles.referralActions}>
            <TouchableOpacity
              style={styles.actionBtn}
              onPress={handleCopyLink}
              activeOpacity={0.8}
            >
              <Copy size={15} color={colors.primary} />
              <Text style={[styles.actionBtnText, { color: colors.primary }]}>
                Copy Link
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.actionBtn, styles.actionBtnOutline]}
              onPress={handleShareLink}
              activeOpacity={0.8}
            >
              <Share2 size={15} color="#FFFFFF" />
              <Text style={[styles.actionBtnText, { color: "#FFFFFF" }]}>
                Share
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* STATS SECTION */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>
            Performance Overview
          </Text>
        </View>

        <View style={styles.statsGrid}>
          <View style={styles.statsRow}>
            <AgentStatCard
              title="Total Referrals"
              value={stats?.totalReferrals?.toString() || agent?.totalReferrals?.toString() || "0"}
              description="Students registered"
              icon={<Users size={20} color="#2563EB" />}
              color="blue"
            />
            <AgentStatCard
              title="Paid Referrals"
              value={stats?.totalPaidReferrals?.toString() || agent?.totalPaidReferrals?.toString() || "0"}
              description="Commission eligible"
              icon={<TrendingUp size={20} color="#10B981" />}
              color="green"
            />
          </View>

          <View style={styles.statsRow}>
            <AgentStatCard
              title="Commission Earned"
              value={`₹${totalEarned}`}
              description="Total earnings"
              icon={<DollarSign size={20} color="#8B5CF6" />}
              color="purple"
            />
            <AgentStatCard
              title="Commission Paid"
              value={`₹${totalPaid}`}
              description="Amount received"
              icon={<DollarSign size={20} color="#F97316" />}
              color="orange"
            />
          </View>
        </View>

        {/* COMMISSION SUMMARY CARD */}
        <View
          style={[
            styles.card,
            {
              backgroundColor: colors.bgCard,
              borderColor: colors.borderPrimary,
            },
          ]}
        >
          <View style={styles.cardHeader}>
            <DollarSign size={18} color={colors.primary} />
            <Text style={[styles.cardTitle, { color: colors.textPrimary }]}>
              Commission Summary
            </Text>
          </View>

          <View style={styles.summaryList}>
            <View style={styles.summaryItem}>
              <Text style={[styles.summaryLabel, { color: colors.textTertiary }]}>
                Pending Commission
              </Text>
              <Text style={[styles.summaryValue, { color: colors.textPrimary }]}>
                ₹{stats?.pendingCommission || 0}
              </Text>
            </View>

            <View style={[styles.divider, { backgroundColor: colors.borderPrimary }]} />

            <View style={styles.summaryItem}>
              <Text style={[styles.summaryLabel, { color: colors.textTertiary }]}>
                Total Earned
              </Text>
              <Text style={[styles.summaryValue, { color: colors.textPrimary }]}>
                ₹{totalEarned}
              </Text>
            </View>

            <View style={[styles.divider, { backgroundColor: colors.borderPrimary }]} />

            <View style={styles.summaryItem}>
              <Text style={[styles.summaryLabel, { color: colors.textTertiary }]}>
                Total Paid
              </Text>
              <Text style={[styles.summaryValue, { color: colors.textPrimary }]}>
                ₹{totalPaid}
              </Text>
            </View>

            <View style={[styles.divider, { backgroundColor: colors.borderPrimary }]} />

            <View style={[styles.summaryItem, styles.payoutHighlight]}>
              <Text style={[styles.summaryLabel, { color: "#10B981", fontWeight: "700" }]}>
                Available for Payout
              </Text>
              <Text style={[styles.summaryValue, { color: "#10B981", fontWeight: "800", fontSize: 18 }]}>
                ₹{availablePayout}
              </Text>
            </View>
          </View>
        </View>

        {/* QUICK ACTIONS */}
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>
            Quick Actions
          </Text>
        </View>

        <AgentActionCard
          title="View My Students"
          description="Track and manage all students registered with your referral code"
          icon="👥"
          buttonText="View Students"
          onPress={() => router.push("/(app)/students")}
        />

        <AgentActionCard
          title="Commission Report"
          description="Detailed breakdown of paid and pending student referral earnings"
          icon="💰"
          buttonText="View Report"
          onPress={() => router.push("/(app)/students")}
        />

        <AgentActionCard
          title="Share Referral Link"
          description="Broadcast your link directly to students via WhatsApp or SMS"
          icon="🔗"
          buttonText="Share Link"
          onPress={handleShareLink}
        />

        {/* AGENT INFORMATION CARD */}
        <View
          style={[
            styles.card,
            {
              backgroundColor: colors.bgCard,
              borderColor: colors.borderPrimary,
            },
          ]}
        >
          <View style={styles.cardHeader}>
            <ShieldCheck size={18} color={colors.primary} />
            <Text style={[styles.cardTitle, { color: colors.textPrimary }]}>
              Agent Information
            </Text>
          </View>

          <View style={styles.infoList}>
            <View style={styles.infoRow}>
              <Text style={[styles.infoLabel, { color: colors.textTertiary }]}>Name</Text>
              <Text style={[styles.infoValue, { color: colors.textPrimary }]}>
                {agent?.fullName || "—"}
              </Text>
            </View>

            <View style={[styles.divider, { backgroundColor: colors.borderPrimary }]} />

            <View style={styles.infoRow}>
              <Text style={[styles.infoLabel, { color: colors.textTertiary }]}>Email</Text>
              <Text style={[styles.infoValue, { color: colors.textPrimary }]}>
                {agent?.email || "—"}
              </Text>
            </View>

            <View style={[styles.divider, { backgroundColor: colors.borderPrimary }]} />

            <View style={styles.infoRow}>
              <Text style={[styles.infoLabel, { color: colors.textTertiary }]}>Agent Code</Text>
              <View style={[styles.codeBadge, { backgroundColor: colors.primary + "15" }]}>
                <Text style={[styles.codeBadgeText, { color: colors.primary }]}>
                  {referralCode}
                </Text>
              </View>
            </View>

            <View style={[styles.divider, { backgroundColor: colors.borderPrimary }]} />

            <View style={styles.infoRow}>
              <Text style={[styles.infoLabel, { color: colors.textTertiary }]}>Commission Rate</Text>
              <Text style={[styles.infoValue, { color: "#10B981", fontWeight: "700" }]}>
                ₹{commissionRate}/student
              </Text>
            </View>

            <View style={[styles.divider, { backgroundColor: colors.borderPrimary }]} />

            <View style={styles.infoRow}>
              <Text style={[styles.infoLabel, { color: colors.textTertiary }]}>Status</Text>
              <View style={styles.statusBadge}>
                <CheckCircle size={14} color="#10B981" />
                <Text style={styles.statusText}>Active</Text>
              </View>
            </View>
          </View>
        </View>

        {/* RECENT ACTIVITY */}
        <View
          style={[
            styles.card,
            {
              backgroundColor: colors.bgCard,
              borderColor: colors.borderPrimary,
            },
          ]}
        >
          <View style={styles.cardHeader}>
            <Activity size={18} color={colors.primary} />
            <Text style={[styles.cardTitle, { color: colors.textPrimary }]}>
              Recent Activity
            </Text>
          </View>

          {stats && stats.recentReferrals > 0 ? (
            <View style={styles.activityList}>
              <View style={styles.activityItem}>
                <View style={[styles.activityDot, { backgroundColor: colors.primary }]} />
                <View style={styles.activityContent}>
                  <Text style={[styles.activityTitle, { color: colors.textPrimary }]}>
                    New Referral
                  </Text>
                  <Text style={[styles.activityDesc, { color: colors.textTertiary }]}>
                    Student registered using your referral code
                  </Text>
                </View>
              </View>

              <View style={styles.activityItem}>
                <View style={[styles.activityDot, { backgroundColor: "#10B981" }]} />
                <View style={styles.activityContent}>
                  <Text style={[styles.activityTitle, { color: colors.textPrimary }]}>
                    Commission Earned
                  </Text>
                  <Text style={[styles.activityDesc, { color: colors.textTertiary }]}>
                    ₹{commissionRate} commission credited for student completion
                  </Text>
                </View>
              </View>
            </View>
          ) : (
            <View style={styles.emptyActivity}>
              <Users size={32} color={colors.textTertiary} style={styles.emptyIcon} />
              <Text style={[styles.emptyTitle, { color: colors.textSecondary }]}>
                No Recent Activity
              </Text>
              <Text style={[styles.emptyDesc, { color: colors.textTertiary }]}>
                Start sharing your referral link with students to track live activity.
              </Text>
            </View>
          )}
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
  welcomeSection: {
    marginBottom: 20,
  },
  welcomeTitle: {
    fontSize: 22,
    fontWeight: "800",
    marginBottom: 4,
  },
  welcomeSub: {
    fontSize: 13,
    lineHeight: 18,
  },
  referralCard: {
    borderRadius: 20,
    padding: 20,
    marginBottom: 24,
    shadowColor: "#2563EB",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 14,
    elevation: 6,
  },
  referralBadge: {
    alignSelf: "flex-start",
    backgroundColor: "rgba(255, 255, 255, 0.25)",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    marginBottom: 8,
  },
  referralBadgeText: {
    color: "#FFFFFF",
    fontSize: 10,
    fontWeight: "800",
    letterSpacing: 0.5,
  },
  referralTitle: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "800",
    marginBottom: 4,
  },
  referralDesc: {
    color: "rgba(255, 255, 255, 0.85)",
    fontSize: 12,
    lineHeight: 16,
    marginBottom: 14,
  },
  urlBox: {
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 14,
  },
  urlText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontFamily: Platform.OS === "ios" ? "Courier" : "monospace",
  },
  referralActions: {
    flexDirection: "row",
    gap: 10,
  },
  actionBtn: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFFFFF",
    paddingVertical: 10,
    borderRadius: 10,
    gap: 6,
  },
  actionBtnOutline: {
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.4)",
  },
  actionBtnText: {
    fontSize: 13,
    fontWeight: "700",
  },
  sectionHeader: {
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
  },
  statsGrid: {
    gap: 12,
    marginBottom: 20,
  },
  statsRow: {
    flexDirection: "row",
    gap: 12,
  },
  card: {
    borderRadius: 18,
    borderWidth: 1,
    padding: 18,
    marginBottom: 20,
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 14,
  },
  cardTitle: {
    fontSize: 15,
    fontWeight: "700",
  },
  summaryList: {
    gap: 10,
  },
  summaryItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 2,
  },
  summaryLabel: {
    fontSize: 13,
  },
  summaryValue: {
    fontSize: 14,
    fontWeight: "600",
  },
  divider: {
    height: 1,
  },
  payoutHighlight: {
    paddingTop: 6,
  },
  infoList: {
    gap: 10,
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 2,
  },
  infoLabel: {
    fontSize: 13,
  },
  infoValue: {
    fontSize: 13,
    fontWeight: "600",
  },
  codeBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  codeBadgeText: {
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  statusText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#10B981",
  },
  activityList: {
    gap: 14,
  },
  activityItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
  },
  activityDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginTop: 5,
  },
  activityContent: {
    flex: 1,
  },
  activityTitle: {
    fontSize: 13,
    fontWeight: "600",
    marginBottom: 2,
  },
  activityDesc: {
    fontSize: 12,
  },
  emptyActivity: {
    alignItems: "center",
    paddingVertical: 20,
  },
  emptyIcon: {
    marginBottom: 8,
  },
  emptyTitle: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 4,
  },
  emptyDesc: {
    fontSize: 12,
    textAlign: "center",
    paddingHorizontal: 20,
    lineHeight: 16,
  },
});

export default AgentDashboardScreen;
