// src/feature/agent/hooks/useAgentStudents.ts

import { useState, useMemo } from "react";
import { useGetAgentStudentsQuery } from "../api/agentApi";
import { Student, StudentFilters } from "../types/agent.types";

export function useAgentStudents() {
  const {
    data,
    isLoading,
    isFetching,
    error,
    refetch,
  } = useGetAgentStudentsQuery(undefined, {
    refetchOnFocus: true,
  });

  const [filters, setFilters] = useState<StudentFilters>({
    search: "",
    paymentFilter: "all",
    universityFilter: "all",
    collegeFilter: "all",
  });

  const students: Student[] = useMemo(() => {
    return data?.students || [];
  }, [data]);

  const filteredStudents = useMemo(() => {
    let result = [...students];

    // Search filter
    if (filters.search.trim()) {
      const term = filters.search.trim().toLowerCase();
      result = result.filter(
        (s) =>
          s.fullName?.toLowerCase().includes(term) ||
          s.email?.toLowerCase().includes(term) ||
          s.contactNumber?.includes(term) ||
          s.organizationRegNo?.toLowerCase().includes(term) ||
          s.rollNumber?.toLowerCase().includes(term)
      );
    }

    // Payment filter
    if (filters.paymentFilter !== "all") {
      if (filters.paymentFilter === "paid") {
        result = result.filter(
          (s) => s.hasPaid || s.payment?.status?.toLowerCase() === "paid"
        );
      } else if (filters.paymentFilter === "pending") {
        result = result.filter(
          (s) => !s.hasPaid && s.payment?.status?.toLowerCase() !== "paid"
        );
      }
    }

    // University filter
    if (filters.universityFilter !== "all") {
      result = result.filter((s) => s.universityName === filters.universityFilter);
    }

    // College filter
    if (filters.collegeFilter !== "all") {
      result = result.filter((s) => s.collegeName === filters.collegeFilter);
    }

    return result;
  }, [students, filters]);

  const uniqueUniversities = useMemo(() => {
    return Array.from(new Set(students.map((s) => s.universityName))).filter(
      Boolean
    );
  }, [students]);

  const uniqueColleges = useMemo(() => {
    return Array.from(new Set(students.map((s) => s.collegeName))).filter(
      Boolean
    );
  }, [students]);

  const clearFilters = () => {
    setFilters({
      search: "",
      paymentFilter: "all",
      universityFilter: "all",
      collegeFilter: "all",
    });
  };

  return {
    students,
    filteredStudents,
    totalCount: students.length,
    filteredCount: filteredStudents.length,
    filters,
    setFilters,
    clearFilters,
    uniqueUniversities,
    uniqueColleges,
    isLoading,
    isFetching,
    error,
    refetch,
  };
}

export default useAgentStudents;
