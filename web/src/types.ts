export interface User {
  id: number;
  name: string;
  email: string;
}

export interface LoginResponse {
  message: string;
  token: string;
  user: User;
}

export interface RegisterResponse {
  message: string;
  user: User;
}

export interface Workout {
  id: number;
  user_id: number;
  title: string;
  is_active: boolean;
  created_at: string;
}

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
}

export interface Exercise {
  id: number;
  name: string;
  muscle_group: string;
  user_id: number | null;
}