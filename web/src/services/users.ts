import { apiRequest } from "./api";
import type { User } from "../types";

// Busca os dados do usuário autenticado
export async function getCurrentUser(): Promise<User> {
    const response = await apiRequest("/api/users/me");

    return response.user;
}

// Atualiza a meta diária de hidratação
export async function updateHydrationGoal(
    goalMl: number
) {
    return apiRequest("/api/users/hydration-goal", {
        method: "PUT",
        body: JSON.stringify({
            hydration_goal_ml: goalMl,
        }),
    });
}


// Atualiza os dados básicos do perfil
export async function updateProfile(data: {
    name: string;
    weight_kg: number;
    height_cm: number;
}) {
    return apiRequest("/api/users/profile", {
        method: "PUT",
        body: JSON.stringify(data),
    });
}

// Envia uma nova foto de perfil
export async function updateProfileImage(image: File) {
    const formData = new FormData();

    formData.append("image", image);

    return apiRequest("/api/users/profile/photo", {
        method: "PUT",
        body: formData,
    });
}

// Busca a foto de perfil
export async function getProfileImage(): Promise<Blob> {
    return apiRequest("/api/users/profile/photo");
}
