import { apiRequest } from "./api";
import type { Hydration } from "../types";

export async function getHydration(): Promise<Hydration[]> {
    return apiRequest("/api/hydration");
}

export async function createHydration(data: {
    date: string;
    amount_ml: number;
}): Promise<Hydration> {
    return apiRequest("/api/hydration", {
        method: "POST",
        body: JSON.stringify(data),
    });
}

export async function updateHydration(
    id: number,
    data: {
        date?: string;
        amount_ml?: number;
    }
): Promise<Hydration> {
    return apiRequest(`/api/hydration/${id}`, {
        method: "PUT",
        body: JSON.stringify(data),
    });
}

export async function deleteHydration(id: number): Promise<void> {
    return apiRequest(`/api/hydration/${id}`, {
        method: "DELETE",
    });
}