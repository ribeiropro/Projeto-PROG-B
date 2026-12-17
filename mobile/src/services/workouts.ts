import { apiRequest } from "./api";

export interface Workout {
  id: number;
  title: string;
  is_active: boolean;
}

export async function getWorkouts(): Promise<Workout[]> {
  return apiRequest("/api/workouts");
}