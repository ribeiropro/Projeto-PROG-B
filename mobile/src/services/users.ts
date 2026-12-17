import { apiRequest } from "./api";

export interface CurrentUser {
  id: number;
  name: string;
  email: string;
  weight_kg: number;
  height_cm: number;
  hydration_goal_ml: number | null;
}

export async function getCurrentUser(): Promise<CurrentUser> {
  const response = await apiRequest("/api/users/me");

  return response.user;
}