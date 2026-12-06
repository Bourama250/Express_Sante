import { apiClient, apiFetch } from "../../../shared/api/httpClient";

async function fetchList(endpoint) {
  const response = await apiFetch(endpoint);
  if (!response.ok) {
    throw new Error(`Erreur de chargement (${response.status})`);
  }
  const data = await response.json();
  return Array.isArray(data) ? data : [];
}

export const createReservation = (reservation) =>
  apiClient.post("/express/reservation", reservation);
export const getReservation = (reservationId) =>
  apiClient.get(`/express/reservation/${encodeURIComponent(reservationId)}`);
export const listReservations = () => apiFetch("/express/reservation");
export const deleteReservation = (reservationId) =>
  apiFetch(`/express/reservation/${encodeURIComponent(reservationId)}`, {
    method: "DELETE",
  });
export const getUpcomingBookings = () =>
  fetchList("/express/patient/reservations/upcoming");
export const getBookingHistory = () =>
  fetchList("/express/patient/reservations/history");
export const updateReservationLocation = (reservationId, method, coordinates) =>
  apiFetch(
    `/express/reservation/${encodeURIComponent(reservationId)}/location`,
    {
      method,
      ...(coordinates && { body: JSON.stringify(coordinates) }),
    },
  );
