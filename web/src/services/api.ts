const API_URL = "https://zany-parakeet-779r9wxxgvw63xq46-3000.app.github.dev";

export async function apiRequest(
  endpoint: string,
  options: RequestInit = {}
) {
  const token = localStorage.getItem("token");

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    },
  });

  const data = response.status === 204
  ? null
  : await response.json();

  if (!response.ok) {
    throw new Error(
      data.error?.message || data.message || "Erro na requisição."
    );
  }

  return data;
}