import AsyncStorage from "@react-native-async-storage/async-storage";
import { apiRequest } from "./api";

interface LoginData {
    email: string;
    password: string;
}

interface RegisterData {
    name: string;
    email: string;
    password: string;
    weight_kg: number;
    height_cm: number;
}

interface AuthResponse {
    message: string;
    token: string;
    user: {
        id: number;
        name: string;
        email: string;
        weight_kg: number;
        height_cm: number;
        hydration_goal_ml: number | null;
    };
}

export async function login(data: LoginData): Promise<AuthResponse> {
    const response = await apiRequest("/api/users/login", {
        method: "POST",
        body: JSON.stringify(data),
    });

    await AsyncStorage.setItem("token", response.token);

    return response;
}

export async function register(
    data: RegisterData
) {
    return apiRequest("/api/users/register", {
        method: "POST",
        body: JSON.stringify(data),
    });
}

export async function logout(): Promise<void> {
    await AsyncStorage.removeItem("token");
}
