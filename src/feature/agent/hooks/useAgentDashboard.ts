// src/feature/agent/hooks/useAgentDashboard.ts

import { useGetAgentStatsQuery } from "../api/agentApi";

export function useAgentDashboard() {
  const {
    data,
    isLoading,
    isFetching,
    error,
    refetch,
  } = useGetAgentStatsQuery(undefined, {
    pollingInterval: 60000,
    refetchOnFocus: true,
    refetchOnReconnect: true,
  });

  return {
    agent: data?.agent || null,
    stats: data?.stats || null,
    isLoading,
    isFetching,
    error,
    refetch,
  };
}

export default useAgentDashboard;
