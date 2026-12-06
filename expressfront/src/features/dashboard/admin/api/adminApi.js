import { apiClient, apiFetch } from "../../../../shared/api/httpClient";

export const listMissions = () => apiFetch("/express/mission");
export const createMission = (mission) =>
  apiClient.post("/express/mission", mission);
export const updateMission = (missionId, mission) =>
  apiClient.patch(`/express/mission/${encodeURIComponent(missionId)}`, mission);
export const deleteMission = (missionId) =>
  apiFetch(`/express/mission/${encodeURIComponent(missionId)}`, {
    method: "DELETE",
  });
export const listReports = () => apiFetch("/express/rapport");
export const deleteReport = (reportId) =>
  apiFetch(`/express/rapport/${encodeURIComponent(reportId)}`, {
    method: "DELETE",
  });
