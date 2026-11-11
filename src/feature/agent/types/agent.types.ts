// src/feature/agent/types/agent.types.ts

export interface AgentData {
  id: string;
  _id?: string;
  fullName: string;
  email: string;
  agentCode: string;
  commissionRate: number;
  totalReferrals: number;
  totalPaidReferrals: number;
  totalCommissionEarned: number;
  totalCommissionPaid: number;
  isActive: boolean;
}

export interface AgentStats {
  totalReferrals: number;
  totalPaidReferrals: number;
  totalCommissionEarned: number;
  totalCommissionPaid: number;
  pendingCommission: number;
  recentReferrals: number;
}

export interface Student {
  _id: string;
  fullName: string;
  email: string;
  contactNumber: string;
  universityName: string;
  collegeName: string;
  department: string;
  classSemester: string;
  rollNumber: string;
  organizationRegNo: string;
  hasPaid: boolean;
  payment?: {
    status: string;
    method?: string;
  };
  referral?: {
    agentCode: string;
    commissionEligible: boolean;
    commissionPaid: boolean;
    commissionAmount?: number;
  };
  createdAt: string;
  internshipStart?: string;
  internshipEnd?: string;
}

export interface StudentFilters {
  search: string;
  paymentFilter: string;
  universityFilter: string;
  collegeFilter: string;
}

export interface AgentStatsResponse {
  success: boolean;
  agent: AgentData;
  stats: AgentStats;
}

export interface AgentStudentsResponse {
  success: boolean;
  students: Student[];
  count: number;
}
