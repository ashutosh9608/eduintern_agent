// src/feature/agent/api/agentApi.ts

import { baseApi } from "../../../lib/baseApi";
import {
  AgentStatsResponse,
  AgentStudentsResponse,
} from "../types/agent.types";

export const agentApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAgentStats: builder.query<AgentStatsResponse, void>({
      query: () => "/agent/stats",
      providesTags: ["AgentStats"],
    }),

    getAgentStudents: builder.query<AgentStudentsResponse, void>({
      query: () => "/agent/students",
      providesTags: ["AgentStudents"],
    }),
  }),
  overrideExisting: true,
});

export const {
  useGetAgentStatsQuery,
  useLazyGetAgentStatsQuery,
  useGetAgentStudentsQuery,
  useLazyGetAgentStudentsQuery,
} = agentApi;
