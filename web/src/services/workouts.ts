import { apiRequest } from "./api";
import type { Workout } from "../types";

export async function getWorkouts(): Promise<Workout[]> {
  return apiRequest("/api/workouts");
}

export async function createWorkout(data: {
  title: string;
  is_active?: boolean;
}): Promise<Workout> {
  return apiRequest("/api/workouts", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export async function updateWorkout(
  id: number,
  data: {
    title?: string;
    is_active?: boolean;
  }
): Promise<Workout> {
  return apiRequest(`/api/workouts/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
}

export async function deleteWorkout(id: number): Promise<void> {
  return apiRequest(`/api/workouts/${id}`, {
    method: "DELETE",
  });
}

export async function getWorkout(id: number): Promise<Workout> {
  return apiRequest(`/api/workouts/${id}`);
}