import { apiRequest } from "./api";

export interface WorkoutSession {
    id: number;
    workout_day_id: number;
    started_at: string;
    finished_at: string | null;
    workout_title: string | null;
    workout_day_name: string | null;
}

export async function getWorkoutSessions(): Promise<WorkoutSession[]> {
    return apiRequest("/api/workout-sessions");
}

export async function createWorkoutSession(workoutDayId: number) {
    return apiRequest("/api/workout-sessions", {
        method: "POST",
        body: JSON.stringify({
            workout_day_id: workoutDayId,
        }),
    });
}

export async function finishWorkoutSession(sessionId: number) {
    return apiRequest(`/api/workout-sessions/${sessionId}/finish`, {
        method: "PUT",
    });
}