// src/feature/agent/repository/AgentRepository.ts

import { cacheLessApi } from "../../../lib/baseApi";
import { AgentData, AgentStats, Student } from "../types/agent.types";

export class AgentRepository {
  static async getStats(): Promise<{ agent: AgentData; stats: AgentStats }> {
    const res = await cacheLessApi.get("/agent/stats");
    return {
      agent: res.data?.agent,
      stats: res.data?.stats,
    };
  }

  static async getMe(): Promise<AgentData> {
    const res = await cacheLessApi.get("/agent/stats");
    return res.data?.agent;
  }

  static async getStudents(): Promise<Student[]> {
    const res = await cacheLessApi.get("/agent/students");
    return res.data?.students || [];
  }
}

export default AgentRepository;
