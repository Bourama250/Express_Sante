import { apiClient, apiFetch } from "../../../shared/api/httpClient";

async function fetchList(endpoint) {
  const response = await apiFetch(endpoint);
  if (!response.ok) {
    throw new Error(`Erreur de chargement (${response.status})`);
  }
  const data = await response.json();
  return Array.isArray(data) ? data : [];
}

export const createPaymentIntent = (reservationId) =>
  apiClient.post(
    `/express/reservation/${encodeURIComponent(reservationId)}/payment-intent`,
  );
export const getPatientPayments = () => fetchList("/express/patient/payments");
export const listPayments = () => apiFetch("/express/paiement");
export const deletePayment = (paymentId) =>
  apiFetch(`/express/paiement/${encodeURIComponent(paymentId)}`, {
    method: "DELETE",
  });
