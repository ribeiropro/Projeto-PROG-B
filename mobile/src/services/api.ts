import AsyncStorage from "@react-native-async-storage/async-storage";

export const API_URL = "https://zany-parakeet-779r9wxxgvw63xq46-3000.app.github.dev";

export async function apiRequest(
  endpoint: string,
  options: RequestInit = {}
) {
  if (!API_URL) {
    throw new Error("Endereço da API não configurado.");
  }

  const token = await AsyncStorage.getItem("token");

  const headers = new Headers(options.headers);

  if (options.body instanceof FormData) {
    headers.delete("Content-Type");
  } else {
    headers.set("Content-Type", "application/json");
  }

  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers,
  });

  const contentType = response.headers.get("content-type") || "";

  const data =
    response.status === 204
      ? null
      : contentType.includes("application/json")
        ? await response.json()
        : await response.text();

  if (!response.ok) {
    throw new Error(
      data?.error?.message ||
      data?.message ||
      "Erro na requisição."
    );
  }

  return data;
}
