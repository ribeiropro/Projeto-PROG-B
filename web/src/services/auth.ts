import { apiRequest } from "./api";
import type {
  LoginResponse,
  RegisterResponse,
} from "../types";

interface RegisterData {
  name: string;
  email: string;
  password: string;
  weight_kg: number;
  height_cm: number;
}

interface LoginData {
  email: string;
  password: string;
}

export async function register(
  data: RegisterData
): Promise<RegisterResponse> {
  return apiRequest("/api/users/register", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export async function login(
  data: LoginData
): Promise<LoginResponse> {
  return apiRequest("/api/users/login", {
    method: "POST",
    body: JSON.stringify(data),
  });
}
