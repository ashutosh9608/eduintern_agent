// src/feature/agent/service/AgentService.ts

import { AgentRepository } from "../repository/AgentRepository";
import { AgentData, AgentStats, Student, StudentFilters } from "../types/agent.types";

export class AgentService {
  static async getDashboardStats(): Promise<{ agent: AgentData; stats: AgentStats }> {
    return AgentRepository.getStats();
  }

  static async getProfile(): Promise<AgentData> {
    return AgentRepository.getMe();
  }

  static async getStudents(): Promise<Student[]> {
    return AgentRepository.getStudents();
  }

  static filterStudents(students: Student[], filters: StudentFilters): Student[] {
    let result = [...students];

    if (filters.search?.trim()) {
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

    if (filters.paymentFilter && filters.paymentFilter !== "all") {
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

    if (filters.universityFilter && filters.universityFilter !== "all") {
      result = result.filter((s) => s.universityName === filters.universityFilter);
    }

    if (filters.collegeFilter && filters.collegeFilter !== "all") {
      result = result.filter((s) => s.collegeName === filters.collegeFilter);
    }

    return result;
  }
}

export default AgentService;
