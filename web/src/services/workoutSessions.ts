import { apiRequest } from "./api";
import type { WorkoutSession, SessionSet } from "../types";

// Lista todas as sessões de treino
export async function getWorkoutSessions(): Promise<WorkoutSession[]> {
  return apiRequest("/api/workout-sessions");
}

// Busca os detalhes de uma sessão
export async function getWorkoutSessionSets(
  sessionId: number
): Promise<SessionSet[]> {
  return apiRequest(`/api/session-sets/session/${sessionId}`);
}