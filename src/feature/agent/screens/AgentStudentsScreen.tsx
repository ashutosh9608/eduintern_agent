// src/feature/agent/screens/AgentStudentsScreen.tsx

import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  RefreshControl,
  TouchableOpacity,
  TextInput,
  Modal,
  ScrollView,
  Share,
  Platform,
} from "react-native";
import {
  Search,
  Filter,
  Download,
  Users,
  X,
} from "lucide-react-native";
import { useTheme } from "../../../hooks/useTheme";
import { useFeedback } from "../../../hooks/useFeedback";
import { useAgentStudents } from "../hooks/useAgentStudents";
import { AgentHeader } from "../components/AgentHeader";
import { AgentStudentCard } from "../components/AgentStudentCard";

export function AgentStudentsScreen() {
  const { colors, isDark } = useTheme();
  const { showSuccess, showError } = useFeedback();
  const {
    students,
    filteredStudents,
    totalCount,
    filteredCount,
    filters,
    setFilters,
    clearFilters,
    uniqueUniversities,
    isFetching,
    refetch,
  } = useAgentStudents();

  const [filterModalVisible, setFilterModalVisible] = useState(false);

  // Summary Metrics
  const paidCount = students.filter(
    (s) => s.hasPaid || s.payment?.status?.toLowerCase() === "paid"
  ).length;

  const eligibleCount = students.filter(
    (s) => s.referral?.commissionEligible
  ).length;

  const totalCommission = students
    .filter((s) => s.referral?.commissionEligible)
    .reduce((sum, s) => sum + (s.referral?.commissionAmount || 0), 0);

  // CSV Export
  const handleExportCSV = async () => {
    try {
      if (filteredStudents.length === 0) {
        showError("No students to export.");
        return;
      }

      const headers = [
        "Name",
        "Email",
        "Phone",
        "University",
        "College",
        "Department",
        "Semester",
        "Roll Number",
        "Org Reg No",
        "Payment Status",
        "Commission Eligible",
        "Registration Date",
      ];

      const rows = filteredStudents.map((s) => [
        `"${s.fullName || ""}"`,
        `"${s.email || ""}"`,
        `"${s.contactNumber || ""}"`,
        `"${s.universityName || ""}"`,
        `"${s.collegeName || ""}"`,
        `"${s.department || ""}"`,
        `"${s.classSemester || ""}"`,
        `"${s.rollNumber || ""}"`,
        `"${s.organizationRegNo || ""}"`,
        `"${s.hasPaid || s.payment?.status === "paid" ? "Paid" : "Pending"}"`,
        `"${s.referral?.commissionEligible ? "Yes" : "No"}"`,
        `"${s.createdAt ? new Date(s.createdAt).toLocaleDateString("en-IN") : ""}"`,
      ]);

      const csvString = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");

      if (Platform.OS === "web" && typeof window !== "undefined") {
        const blob = new Blob([csvString], { type: "text/csv;charset=utf-8;" });
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = `my-students-${new Date().toISOString().split("T")[0]}.csv`;
        link.click();
        window.URL.revokeObjectURL(url);
        showSuccess("Students exported to CSV successfully!");
      } else {
        await Share.share({
          title: "My Referred Students CSV",
          message: csvString,
        });
        showSuccess("CSV data ready to share/save!");
      }
    } catch (e) {
      console.error("Export error:", e);
      showError("Could not export CSV data.");
    }
  };

  const hasActiveFilters =
    filters.paymentFilter !== "all" ||
    filters.universityFilter !== "all" ||
    filters.collegeFilter !== "all" ||
    !!filters.search;

  return (
    <View style={[styles.container, { backgroundColor: colors.bgPrimary }]}>
      <AgentHeader showBack={true} />

      {/* TOP HEADER TITLE */}
      <View style={[styles.headerBanner, { backgroundColor: colors.bgCard, borderBottomColor: colors.borderPrimary }]}>
        <View style={styles.headerLeft}>
          <Text style={[styles.pageTitle, { color: colors.textPrimary }]}>
            My Students
          </Text>
          <Text style={[styles.pageSubtitle, { color: colors.textTertiary }]}>
            {filteredCount} of {totalCount} students referred by you
          </Text>
        </View>

        <TouchableOpacity
          style={[styles.exportBtn, { backgroundColor: "#10B981" }]}
          onPress={handleExportCSV}
          activeOpacity={0.8}
        >
          <Download size={15} color="#FFFFFF" />
          <Text style={styles.exportBtnText}>Export CSV</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={filteredStudents}
        keyExtractor={(item) => item._id || item.organizationRegNo}
        renderItem={({ item }) => <AgentStudentCard student={item} />}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl
            refreshing={isFetching}
            onRefresh={refetch}
            colors={[colors.primary]}
            tintColor={colors.primary}
          />
        }
        ListHeaderComponent={
          <View style={styles.listHeader}>
            {/* 4 SUMMARY STAT CARDS */}
            <View style={styles.metricsGrid}>
              <View style={[styles.metricCard, { backgroundColor: colors.bgCard, borderColor: colors.borderPrimary }]}>
                <Text style={[styles.metricVal, { color: "#2563EB" }]}>{totalCount}</Text>
                <Text style={[styles.metricLabel, { color: colors.textTertiary }]}>Total Referrals</Text>
              </View>

              <View style={[styles.metricCard, { backgroundColor: colors.bgCard, borderColor: colors.borderPrimary }]}>
                <Text style={[styles.metricVal, { color: "#10B981" }]}>{paidCount}</Text>
                <Text style={[styles.metricLabel, { color: colors.textTertiary }]}>Paid Students</Text>
              </View>

              <View style={[styles.metricCard, { backgroundColor: colors.bgCard, borderColor: colors.borderPrimary }]}>
                <Text style={[styles.metricVal, { color: "#8B5CF6" }]}>{eligibleCount}</Text>
                <Text style={[styles.metricLabel, { color: colors.textTertiary }]}>Commission Eligible</Text>
              </View>

              <View style={[styles.metricCard, { backgroundColor: colors.bgCard, borderColor: colors.borderPrimary }]}>
                <Text style={[styles.metricVal, { color: "#F97316" }]}>₹{totalCommission}</Text>
                <Text style={[styles.metricLabel, { color: colors.textTertiary }]}>Total Commission</Text>
              </View>
            </View>

            {/* SEARCH AND FILTER BAR */}
            <View style={styles.searchSection}>
              <View
                style={[
                  styles.searchBar,
                  {
                    backgroundColor: colors.bgCard,
                    borderColor: colors.borderPrimary,
                  },
                ]}
              >
                <Search size={18} color={colors.textTertiary} style={styles.searchIcon} />
                <TextInput
                  style={[styles.searchInput, { color: colors.textPrimary }]}
                  placeholder="Search by name, email, phone, ID..."
                  placeholderTextColor={colors.textTertiary}
                  value={filters.search}
                  onChangeText={(text) => setFilters((prev) => ({ ...prev, search: text }))}
                />
                {filters.search ? (
                  <TouchableOpacity
                    onPress={() => setFilters((prev) => ({ ...prev, search: "" }))}
                    hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
                  >
                    <X size={16} color={colors.textTertiary} />
                  </TouchableOpacity>
                ) : null}
              </View>

              <TouchableOpacity
                style={[
                  styles.filterTriggerBtn,
                  {
                    backgroundColor: hasActiveFilters ? colors.primary + "15" : colors.bgCard,
                    borderColor: hasActiveFilters ? colors.primary : colors.borderPrimary,
                  },
                ]}
                onPress={() => setFilterModalVisible(true)}
              >
                <Filter size={18} color={hasActiveFilters ? colors.primary : colors.textSecondary} />
              </TouchableOpacity>
            </View>

            {/* QUICK PAYMENT FILTER PILLS */}
            <View style={styles.filterPillsRow}>
              {(["all", "paid", "pending"] as const).map((status) => {
                const active = filters.paymentFilter === status;
                const label =
                  status === "all"
                    ? "All"
                    : status === "paid"
                    ? "Paid Only"
                    : "Pending Only";

                return (
                  <TouchableOpacity
                    key={status}
                    style={[
                      styles.pill,
                      {
                        backgroundColor: active
                          ? colors.primary
                          : isDark
                          ? colors.bgCard
                          : "#F1F5F9",
                        borderColor: active ? colors.primary : colors.borderPrimary,
                      },
                    ]}
                    onPress={() =>
                      setFilters((prev) => ({ ...prev, paymentFilter: status }))
                    }
                  >
                    <Text
                      style={[
                        styles.pillText,
                        { color: active ? "#FFFFFF" : colors.textSecondary },
                      ]}
                    >
                      {label}
                    </Text>
                  </TouchableOpacity>
                );
              })}

              {hasActiveFilters ? (
                <TouchableOpacity
                  style={[styles.clearBtn, { borderColor: colors.borderPrimary }]}
                  onPress={clearFilters}
                >
                  <Text style={[styles.clearBtnText, { color: colors.danger }]}>
                    Reset
                  </Text>
                </TouchableOpacity>
              ) : null}
            </View>
          </View>
        }
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Users size={44} color={colors.textTertiary} style={styles.emptyIcon} />
            <Text style={[styles.emptyTitle, { color: colors.textSecondary }]}>
              No students found
            </Text>
            <Text style={[styles.emptySubtitle, { color: colors.textTertiary }]}>
              {hasActiveFilters
                ? "Try adjusting your search criteria or clearing filters."
                : "Students who register with your referral link will appear here."}
            </Text>
          </View>
        }
      />

      {/* FILTER BOTTOM MODAL */}
      <Modal
        visible={filterModalVisible}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setFilterModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View
            style={[
              styles.modalCard,
              {
                backgroundColor: colors.bgCard,
                borderColor: colors.borderPrimary,
              },
            ]}
          >
            <View style={styles.modalHeader}>
              <Text style={[styles.modalTitle, { color: colors.textPrimary }]}>
                Filter Students
              </Text>
              <TouchableOpacity
                onPress={() => setFilterModalVisible(false)}
                hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
              >
                <X size={20} color={colors.textSecondary} />
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.modalBody} showsVerticalScrollIndicator={false}>
              {/* Payment Filter */}
              <Text style={[styles.filterGroupTitle, { color: colors.textSecondary }]}>
                Payment Status
              </Text>
              <View style={styles.modalOptionsGrid}>
                {[
                  { id: "all", label: "All Payments" },
                  { id: "paid", label: "Paid" },
                  { id: "pending", label: "Pending" },
                ].map((opt) => (
                  <TouchableOpacity
                    key={opt.id}
                    style={[
                      styles.modalOption,
                      {
                        backgroundColor:
                          filters.paymentFilter === opt.id
                            ? colors.primary + "15"
                            : colors.bgSecondary,
                        borderColor:
                          filters.paymentFilter === opt.id
                            ? colors.primary
                            : colors.borderPrimary,
                      },
                    ]}
                    onPress={() =>
                      setFilters((prev) => ({ ...prev, paymentFilter: opt.id }))
                    }
                  >
                    <Text
                      style={[
                        styles.modalOptionText,
                        {
                          color:
                            filters.paymentFilter === opt.id
                              ? colors.primary
                              : colors.textPrimary,
                          fontWeight:
                            filters.paymentFilter === opt.id ? "700" : "500",
                        },
                      ]}
                    >
                      {opt.label}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              {/* University Filter */}
              {uniqueUniversities.length > 0 ? (
                <>
                  <Text style={[styles.filterGroupTitle, { color: colors.textSecondary }]}>
                    University
                  </Text>
                  <View style={styles.modalOptionsCol}>
                    <TouchableOpacity
                      style={[
                        styles.modalOptionRow,
                        {
                          backgroundColor:
                            filters.universityFilter === "all"
                              ? colors.primary + "15"
                              : colors.bgSecondary,
                          borderColor:
                            filters.universityFilter === "all"
                              ? colors.primary
                              : colors.borderPrimary,
                        },
                      ]}
                      onPress={() =>
                        setFilters((prev) => ({ ...prev, universityFilter: "all" }))
                      }
                    >
                      <Text
                        style={[
                          styles.modalOptionText,
                          {
                            color:
                              filters.universityFilter === "all"
                                ? colors.primary
                                : colors.textPrimary,
                          },
                        ]}
                      >
                        All Universities
                      </Text>
                    </TouchableOpacity>

                    {uniqueUniversities.map((uni) => (
                      <TouchableOpacity
                        key={uni}
                        style={[
                          styles.modalOptionRow,
                          {
                            backgroundColor:
                              filters.universityFilter === uni
                                ? colors.primary + "15"
                                : colors.bgSecondary,
                            borderColor:
                              filters.universityFilter === uni
                                ? colors.primary
                                : colors.borderPrimary,
                          },
                        ]}
                        onPress={() =>
                          setFilters((prev) => ({ ...prev, universityFilter: uni }))
                        }
                      >
                        <Text
                          style={[
                            styles.modalOptionText,
                            {
                              color:
                                filters.universityFilter === uni
                                  ? colors.primary
                                  : colors.textPrimary,
                            },
                          ]}
                          numberOfLines={1}
                        >
                          {uni}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </>
              ) : null}
            </ScrollView>

            <View style={styles.modalFooter}>
              <TouchableOpacity
                style={[styles.modalResetBtn, { borderColor: colors.borderPrimary }]}
                onPress={() => {
                  clearFilters();
                  setFilterModalVisible(false);
                }}
              >
                <Text style={[styles.modalResetBtnText, { color: colors.textSecondary }]}>
                  Reset All
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.modalApplyBtn, { backgroundColor: colors.primary }]}
                onPress={() => setFilterModalVisible(false)}
              >
                <Text style={styles.modalApplyBtnText}>Apply Filters</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headerBanner: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
  },
  headerLeft: {
    flex: 1,
  },
  pageTitle: {
    fontSize: 20,
    fontWeight: "800",
    marginBottom: 2,
  },
  pageSubtitle: {
    fontSize: 12,
  },
  exportBtn: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    gap: 6,
  },
  exportBtnText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "700",
  },
  listContent: {
    padding: 16,
    paddingBottom: 90,
  },
  listHeader: {
    marginBottom: 16,
  },
  metricsGrid: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 16,
  },
  metricCard: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 12,
    padding: 10,
    alignItems: "center",
  },
  metricVal: {
    fontSize: 16,
    fontWeight: "800",
    marginBottom: 2,
  },
  metricLabel: {
    fontSize: 10,
    textAlign: "center",
  },
  searchSection: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 12,
  },
  searchBar: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 12,
    height: 44,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 13,
    height: "100%",
  },
  filterTriggerBtn: {
    width: 44,
    height: 44,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  filterPillsRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    flexWrap: "wrap",
  },
  pill: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
  },
  pillText: {
    fontSize: 12,
    fontWeight: "600",
  },
  clearBtn: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 16,
    borderWidth: 1,
  },
  clearBtnText: {
    fontSize: 11,
    fontWeight: "600",
  },
  emptyContainer: {
    alignItems: "center",
    paddingVertical: 40,
    paddingHorizontal: 20,
  },
  emptyIcon: {
    marginBottom: 12,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 4,
  },
  emptySubtitle: {
    fontSize: 13,
    textAlign: "center",
    lineHeight: 18,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "flex-end",
  },
  modalCard: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    borderTopWidth: 1,
    maxHeight: "80%",
    padding: 20,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "800",
  },
  modalBody: {
    marginBottom: 16,
  },
  filterGroupTitle: {
    fontSize: 13,
    fontWeight: "700",
    marginBottom: 10,
    marginTop: 10,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  modalOptionsGrid: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 12,
  },
  modalOption: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: "center",
  },
  modalOptionsCol: {
    gap: 8,
  },
  modalOptionRow: {
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 10,
    borderWidth: 1,
  },
  modalOptionText: {
    fontSize: 13,
  },
  modalFooter: {
    flexDirection: "row",
    gap: 12,
    paddingTop: 10,
  },
  modalResetBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  modalResetBtnText: {
    fontSize: 14,
    fontWeight: "600",
  },
  modalApplyBtn: {
    flex: 2,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  modalApplyBtnText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "700",
  },
});

export default AgentStudentsScreen;
