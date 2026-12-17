import { apiRequest } from "./api";

export interface WorkoutDay {
  id: number;
  workout_id: number;
  name: string;
  day_of_week: string;
}

export interface WorkoutExercise {
  id: number;
  workout_day_id: number;
  exercise_id: number;
  sets: number;
  repetitions: number;
  rest_seconds: number;
  load_kg: number | null;
  position: number;
  exercise_name: string;
  muscle_group: string;
}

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