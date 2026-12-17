export interface User {
  id: number;
  name: string;
  email: string;
  weight_kg: number;
  height_cm: number;
  hydration_goal_ml: number | null;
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

export interface Hydration {
    id: number;
    user_id: number;
    date: string;
    amount_ml: number;
    consumed_at: string;
}

export interface WorkoutSession {
  id: number;
  workout_day_id: number;
  started_at: string;
  finished_at: string | null;
  workout_title: string | null;
  workout_day_name: string | null;
}

export interface SessionSet {
  id: number;
  session_id: number;
  workout_exercise_id: number;
  set_number: number;
  reps_done: number;
  loads_used: number | null;
  completed_at: string;
}