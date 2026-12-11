import { apiRequest } from "./api";
import type {
  WorkoutDay,
  WorkoutExercise,
  Exercise,
} from "../types";

export async function getWorkoutDays(
  workoutId: number
): Promise<WorkoutDay[]> {
  return apiRequest(`/api/workouts/${workoutId}/days`);
}

export async function getWorkoutExercises(
  dayId: number
): Promise<WorkoutExercise[]> {
  return apiRequest(`/api/workout-days/${dayId}/exercises`);
}

export async function getExercises(): Promise<Exercise[]> {
  return apiRequest("/api/exercises");
}

export async function createWorkoutDay(
  workoutId: number,
  data: {
    name: string;
    day_of_week: string;
  }
): Promise<WorkoutDay> {
  return apiRequest(`/api/workouts/${workoutId}/days`, {
    method: "POST",
    body: JSON.stringify(data),
  });
}