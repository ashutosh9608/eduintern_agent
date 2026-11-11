// src/feature/agent/components/AgentStudentCard.tsx

import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, Linking } from "react-native";
import { Phone, Mail, GraduationCap, Building2, CheckCircle2, Clock, DollarSign } from "lucide-react-native";
import { useTheme } from "../../../hooks/useTheme";
import { Student } from "../types/agent.types";

interface AgentStudentCardProps {
  student: Student;
}

export function AgentStudentCard({ student }: AgentStudentCardProps) {
  const { colors, isDark } = useTheme();

  const isPaid =
    student.hasPaid ||
    student.payment?.status?.toLowerCase() === "paid";

  const handleCall = () => {
    if (student.contactNumber) {
      Linking.openURL(`tel:${student.contactNumber}`);
    }
  };

  const handleEmail = () => {
    if (student.email) {
      Linking.openURL(`mailto:${student.email}`);
    }
  };

  const formattedDate = student.createdAt
    ? new Date(student.createdAt).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "Recently";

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
      {/* Top Header: Name & Payment Status */}
      <View style={styles.headerRow}>
        <View style={styles.nameContainer}>
          <Text style={[styles.fullName, { color: colors.textPrimary }]}>
            {student.fullName}
          </Text>
          <Text style={[styles.regNo, { color: colors.textMuted }]}>
            ID: {student.organizationRegNo || student._id?.substring(0, 8)}
          </Text>
        </View>

        <View
          style={[
            styles.paymentBadge,
            {
              backgroundColor: isPaid ? "#10B98118" : "#EF444418",
              borderColor: isPaid ? "#10B98140" : "#EF444440",
            },
          ]}
        >
          {isPaid ? (
            <CheckCircle2 size={13} color="#10B981" />
          ) : (
            <Clock size={13} color="#EF4444" />
          )}
          <Text
            style={[
              styles.paymentText,
              { color: isPaid ? "#10B981" : "#EF4444" },
            ]}
          >
            {isPaid ? "Paid" : "Pending"}
          </Text>
        </View>
      </View>

      {/* Academic Details */}
      <View style={styles.section}>
        <View style={styles.infoRow}>
          <Building2 size={14} color={colors.primary} style={styles.infoIcon} />
          <Text style={[styles.infoText, { color: colors.textSecondary }]} numberOfLines={1}>
            {student.universityName}
          </Text>
        </View>

        {student.collegeName ? (
          <View style={styles.infoRow}>
            <GraduationCap size={14} color={colors.textTertiary} style={styles.infoIcon} />
            <Text style={[styles.infoSubText, { color: colors.textTertiary }]} numberOfLines={1}>
              {student.collegeName}
            </Text>
          </View>
        ) : null}

        <View style={styles.chipsRow}>
          {student.department ? (
            <View style={[styles.chip, { backgroundColor: isDark ? colors.bgSecondary : "#F1F5F9" }]}>
              <Text style={[styles.chipText, { color: colors.textSecondary }]}>
                {student.department}
              </Text>
            </View>
          ) : null}

          {student.classSemester ? (
            <View style={[styles.chip, { backgroundColor: isDark ? colors.bgSecondary : "#F1F5F9" }]}>
              <Text style={[styles.chipText, { color: colors.textSecondary }]}>
                Sem: {student.classSemester}
              </Text>
            </View>
          ) : null}

          {student.rollNumber ? (
            <View style={[styles.chip, { backgroundColor: isDark ? colors.bgSecondary : "#F1F5F9" }]}>
              <Text style={[styles.chipText, { color: colors.textSecondary }]}>
                Roll: {student.rollNumber}
              </Text>
            </View>
          ) : null}
        </View>
      </View>

      {/* Commission Status Banner */}
      <View
        style={[
          styles.commissionBanner,
          {
            backgroundColor: isDark ? colors.bgSecondary : "#F8FAFC",
            borderColor: colors.borderPrimary,
          },
        ]}
      >
        <View style={styles.commissionLeft}>
          <DollarSign size={15} color={student.referral?.commissionEligible ? "#10B981" : colors.textMuted} />
          <Text
            style={[
              styles.commissionLabel,
              {
                color: student.referral?.commissionEligible
                  ? "#10B981"
                  : colors.textMuted,
              },
            ]}
          >
            {student.referral?.commissionEligible
              ? `₹${student.referral.commissionAmount || 0} Eligible`
              : "Not Eligible"}
          </Text>
          {student.referral?.commissionPaid ? (
            <Text style={[styles.paidTag, { color: colors.primary }]}>
              (Paid)
            </Text>
          ) : null}
        </View>

        <Text style={[styles.dateText, { color: colors.textMuted }]}>
          {formattedDate}
        </Text>
      </View>

      {/* Quick Action Footer: Phone & Email */}
      <View style={styles.footerRow}>
        <TouchableOpacity
          style={[styles.contactButton, { backgroundColor: colors.primary + "12" }]}
          onPress={handleCall}
          activeOpacity={0.7}
        >
          <Phone size={14} color={colors.primary} />
          <Text style={[styles.contactText, { color: colors.primary }]}>
            {student.contactNumber}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.contactButton, { backgroundColor: colors.bgSecondary }]}
          onPress={handleEmail}
          activeOpacity={0.7}
        >
          <Mail size={14} color={colors.textSecondary} />
          <Text style={[styles.contactText, { color: colors.textSecondary }]} numberOfLines={1}>
            {student.email}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 18,
    borderWidth: 1,
    padding: 16,
    marginBottom: 14,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 12,
  },
  nameContainer: {
    flex: 1,
    marginRight: 10,
  },
  fullName: {
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 2,
  },
  regNo: {
    fontSize: 11,
    fontWeight: "500",
  },
  paymentBadge: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    borderWidth: 1,
    gap: 4,
  },
  paymentText: {
    fontSize: 12,
    fontWeight: "700",
  },
  section: {
    marginBottom: 12,
    gap: 4,
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  infoIcon: {
    flexShrink: 0,
  },
  infoText: {
    fontSize: 13,
    fontWeight: "600",
    flex: 1,
  },
  infoSubText: {
    fontSize: 12,
    flex: 1,
  },
  chipsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 6,
    marginTop: 6,
  },
  chip: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  chipText: {
    fontSize: 11,
    fontWeight: "500",
  },
  commissionBanner: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    borderWidth: 1,
    marginBottom: 12,
  },
  commissionLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },
  commissionLabel: {
    fontSize: 12,
    fontWeight: "700",
  },
  paidTag: {
    fontSize: 11,
    fontWeight: "600",
  },
  dateText: {
    fontSize: 11,
  },
  footerRow: {
    flexDirection: "row",
    gap: 8,
  },
  contactButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 7,
    paddingHorizontal: 8,
    borderRadius: 8,
    gap: 6,
  },
  contactText: {
    fontSize: 12,
    fontWeight: "600",
  },
});

export default AgentStudentCard;
