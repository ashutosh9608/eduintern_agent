// src/feature/auth/api/authApi.ts

import { baseApi } from "../../../lib/baseApi";
import {
  ApiResponse,
  CurrentUser,
  LoginRequest,
  LoginResponse,
} from "../types/auth.types";

export const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    login: builder.mutation<LoginResponse, LoginRequest>({
      query: (credentials) => ({
        url: "/agent/login",
        method: "POST",
        body: {
          email: credentials.email || credentials.loginId,
          password: credentials.password,
        },
      }),
      transformResponse: (response: any): LoginResponse => {
        if (response?.success) {
          const agentRaw = response.agent || response.user || response.data;
          const user: CurrentUser = {
            id: agentRaw?.id || agentRaw?._id,
            _id: agentRaw?._id || agentRaw?.id,
            fullName: agentRaw?.fullName || agentRaw?.name || "Agent",
            email: agentRaw?.email || "",
            agentCode: agentRaw?.agentCode || "",
            commissionRate: agentRaw?.commissionRate || 0,
            totalReferrals: agentRaw?.totalReferrals || 0,
            totalPaidReferrals: agentRaw?.totalPaidReferrals || 0,
            totalCommissionEarned: agentRaw?.totalCommissionEarned || 0,
            totalCommissionPaid: agentRaw?.totalCommissionPaid || 0,
            isActive: agentRaw?.isActive ?? true,
            role: "agent",
          };

          return {
            success: true,
            message: response.message || "Login successful",
            token: response.token || "",
            agent: user,
            user,
          };
        }
        return response;
      },
      invalidatesTags: ["Auth", "Agent", "AgentStats", "AgentStudents"],
    }),

    getCurrentUser: builder.query<ApiResponse<CurrentUser>, void>({
      query: () => "/agent/stats",
      transformResponse: (response: any): ApiResponse<CurrentUser> => {
        if (response?.success && response?.agent) {
          const agentRaw = response.agent;
          const user: CurrentUser = {
            id: agentRaw?.id || agentRaw?._id,
            _id: agentRaw?._id || agentRaw?.id,
            fullName: agentRaw?.fullName || agentRaw?.name || "Agent",
            email: agentRaw?.email || "",
            agentCode: agentRaw?.agentCode || "",
            commissionRate: agentRaw?.commissionRate || 0,
            totalReferrals: agentRaw?.totalReferrals || 0,
            totalPaidReferrals: agentRaw?.totalPaidReferrals || 0,
            totalCommissionEarned: agentRaw?.totalCommissionEarned || 0,
            totalCommissionPaid: agentRaw?.totalCommissionPaid || 0,
            isActive: agentRaw?.isActive ?? true,
            role: "agent",
          };

          return {
            success: true,
            data: user,
            agent: user,
            user,
          };
        }
        return response;
      },
      providesTags: ["Auth", "Agent"],
    }),

    logout: builder.mutation<void, void>({
      query: () => ({
        url: "/auth/logout",
        method: "POST",
      }),
      invalidatesTags: ["Auth", "Agent", "AgentStats", "AgentStudents"],
    }),
  }),
  overrideExisting: true,
});

export const {
  useLoginMutation,
  useGetCurrentUserQuery,
  useLazyGetCurrentUserQuery,
  useLogoutMutation,
} = authApi;
