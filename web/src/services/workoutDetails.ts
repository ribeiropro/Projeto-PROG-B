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

export async function updateWorkoutDay(
    id: number,
    data: {
        name?: string;
        day_of_week?: string;
    }
): Promise<WorkoutDay> {
    return apiRequest(`/api/workout-days/${id}`, {
        method: "PUT",
        body: JSON.stringify(data),
    });
}

export async function deleteWorkoutDay(
    id: number
): Promise<void> {
    return apiRequest(`/api/workout-days/${id}`, {
        method: "DELETE",
    });
}

export async function createWorkoutExercise(
  dayId: number,
  data: {
    exercise_id: number;
    sets: number;
    repetitions: number;
    rest_seconds: number;
    load_kg: number | null;
    position: number;
  }
): Promise<WorkoutExercise> {
  return apiRequest(`/api/workout-days/${dayId}/exercises`, {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export async function updateWorkoutExercise(
  id: number,
  data: {
    sets?: number;
    repetitions?: number;
    rest_seconds?: number;
    load_kg?: number | null;
    position?: number;
  }
): Promise<WorkoutExercise> {
  return apiRequest(`/api/workout-exercises/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
}

export async function deleteWorkoutExercise(
  id: number
): Promise<void> {
  return apiRequest(`/api/workout-exercises/${id}`, {
    method: "DELETE",
  });
}