import { apiClient, apiFetch } from "../../../shared/api/httpClient";

export const login = (credentials) =>
  apiClient.post("/auth/login", credentials);
export const logoutRequest = () => apiClient.post("/auth/logout");
export const registerUser = (user) => apiClient.post("/auth/register", user);
export const refreshSession = () =>
  apiFetch("/auth/refresh", { method: "POST" });
