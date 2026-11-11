// src/feature/auth/types/auth.types.ts

export type UserRole = "agent" | "AGENT";

export interface AgentUser {
  id: string;
  _id?: string;
  fullName: string;
  email: string;
  agentCode: string;
  commissionRate: number;
  totalReferrals?: number;
  totalPaidReferrals?: number;
  totalCommissionEarned?: number;
  totalCommissionPaid?: number;
  isActive: boolean;
  role: "agent" | "AGENT";
}

export type CurrentUser = AgentUser;

export interface LoginRequest {
  email?: string;
  loginId?: string;
  password: string;
}

export interface LoginResponse {
  success: boolean;
  token?: string;
  agent?: AgentUser;
  user?: AgentUser;
  message?: string;
  error?: string;
}

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  agent?: T;
  user?: T;
  message?: string;
  error?: string;
}
