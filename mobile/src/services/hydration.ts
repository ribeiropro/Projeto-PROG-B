import { apiRequest } from "./api";

export interface Hydration {
    id: number;
    date: string;
    amount_ml: number;
}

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

export async function deleteHydration(id: number): Promise<void> {
    return apiRequest(`/api/hydration/${id}`, {
        method: "DELETE",
    });
}