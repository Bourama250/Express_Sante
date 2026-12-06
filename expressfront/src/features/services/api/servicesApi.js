import { apiClient, apiFetch } from "../../../shared/api/httpClient";

export const listAvailableServices = () => apiFetch("/express/services");
export const listServices = () => apiFetch("/express/service");
export const getService = (serviceId) =>
  apiClient.get(`/express/service/${encodeURIComponent(serviceId)}`);
export const createService = (service) =>
  apiClient.post("/express/service", service);
export const updateService = (serviceId, service) =>
  apiClient.patch(`/express/service/${encodeURIComponent(serviceId)}`, service);
export const deleteService = (serviceId) =>
  apiFetch(`/express/service/${encodeURIComponent(serviceId)}`, {
    method: "DELETE",
  });
