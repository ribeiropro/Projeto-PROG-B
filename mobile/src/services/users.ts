import { apiRequest } from "./api";
import * as FileSystem from "expo-file-system/legacy";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { API_URL } from "./api";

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

export async function updateHydrationGoal(goalMl: number) {
  return apiRequest("/api/users/hydration-goal", {
    method: "PUT",
    body: JSON.stringify({
      hydration_goal_ml: goalMl,
    }),
  });
}

export async function updateProfilePhoto(uri: string) {
  const token = await AsyncStorage.getItem("token");

  if (!token) {
    throw new Error("Usuário não autenticado.");
  }

  const response = await FileSystem.uploadAsync(
    `${API_URL}/api/users/profile/photo`,
    uri,
    {
      httpMethod: "PUT",
      uploadType: FileSystem.FileSystemUploadType.MULTIPART,
      fieldName: "image",
      mimeType: "image/jpeg",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  if (response.status < 200 || response.status >= 300) {
    throw new Error("Não foi possível atualizar a foto.");
  }

  return response;
}

