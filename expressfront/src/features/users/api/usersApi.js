import { apiClient, apiFetch } from "../../../shared/api/httpClient";

export const listUsers = () => apiFetch("/express/users");
export const getUser = (userId) =>
  apiFetch(`/express/user/${encodeURIComponent(userId)}`);
export const createAdminUser = (user) => apiClient.post("/express/user", user);
export const registerPatient = (user) => apiClient.post("/auth/register", user);
export const updateUser = (userId, user) =>
  apiClient.patch(`/express/user/${encodeURIComponent(userId)}`, user);
export const deleteUser = (userId) =>
  apiFetch(`/express/user/${encodeURIComponent(userId)}`, {
    method: "DELETE",
  });
