import { useCallback, useEffect, useState } from "react";
import { apiFetch } from "../utils/api";

const endpoints = {
  upcoming: "/express/patient/reservations/upcoming",
  history: "/express/patient/reservations/history",
  payments: "/express/patient/payments",
};

async function fetchList(endpoint) {
  const response = await apiFetch(endpoint);
  if (!response.ok)
    throw new Error(`Erreur de chargement (${response.status})`);
  const data = await response.json();
  return Array.isArray(data) ? data : [];
}

function formatDate(value) {
  if (!value) return "Date non précisée";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : date.toLocaleString();
}

export default function PatientBookingsPanel() {
  const [upcoming, setUpcoming] = useState([]);
  const [history, setHistory] = useState([]);
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [locationError, setLocationError] = useState("");
  const [locationNotice, setLocationNotice] = useState("");
  const [busyReservation, setBusyReservation] = useState(null);
  const [sharingReservationIds, setSharingReservationIds] = useState([]);

  const loadBookings = useCallback(async () => {
    setLoading(true);
    setLoadError("");
    try {
      const [nextBookings, allBookings, allPayments] = await Promise.all([
        fetchList(endpoints.upcoming),
        fetchList(endpoints.history),
        fetchList(endpoints.payments),
      ]);
      setUpcoming(nextBookings);
      setHistory(allBookings);
      setPayments(allPayments);
    } catch (error) {
      setLoadError(error.message || "Impossible de charger vos réservations.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadBookings();
  }, [loadBookings]);

  const updateLocation = async (reservationId, method, coordinates) => {
    setBusyReservation(reservationId);
    setLocationError("");
    setLocationNotice("");
    try {
      const response = await apiFetch(
        `/express/reservation/${encodeURIComponent(reservationId)}/location`,
        {
          method,
          ...(coordinates && { body: JSON.stringify(coordinates) }),
        },
      );
      if (!response.ok) {
        let detail = "";
        try {
          const problem = await response.json();
          detail = problem.detail || problem.message || "";
        } catch {
          detail = "";
        }
        throw new Error(
          detail || `Impossible de modifier le partage (${response.status}).`,
        );
      }
      if (method === "PUT") {
        setSharingReservationIds((ids) => [
          ...new Set([...ids, reservationId]),
        ]);
        setLocationNotice(
          "Votre position a été partagée avec l’équipe affectée à cette réservation.",
        );
      } else {
        setSharingReservationIds((ids) =>
          ids.filter((id) => id !== reservationId),
        );
        setLocationNotice("Le partage de votre position a été arrêté.");
      }
    } catch (error) {
      setLocationError(
        error.message || "Impossible de partager votre position.",
      );
    } finally {
      setBusyReservation(null);
    }
  };

  const shareLocation = (reservationId) => {
    setLocationError("");
    setLocationNotice("");
    if (!navigator.geolocation) {
      setLocationError(
        "La géolocalisation n’est pas disponible dans ce navigateur.",
      );
      return;
    }
    setBusyReservation(reservationId);
    navigator.geolocation.getCurrentPosition(
      ({ coords }) =>
        updateLocation(reservationId, "PUT", {
          latitude: coords.latitude,
          longitude: coords.longitude,
        }),
      (error) => {
        setBusyReservation(null);
        setLocationError(
          error.code === error.PERMISSION_DENIED
            ? "Autorisez l’accès à votre position pour la partager."
            : "Impossible de récupérer votre position GPS.",
        );
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 },
    );
  };

  return (
    <section
      className="mt-8 space-y-8"
      aria-label="Mes réservations et paiements"
    >
      <section className="rounded-3xl border border-slate-200 bg-slate-50 p-5 shadow-sm">
        <div className="mb-5">
          <h2 className="text-xl font-semibold text-slate-900">
            Mes prochains rendez-vous
          </h2>
          <p className="text-sm text-slate-600">
            Consultez vos réservations à venir et partagez votre position après
            confirmation.
          </p>
        </div>
        {loading ? (
          <p className="rounded-2xl bg-white p-4 text-sm text-slate-600">
            Chargement de vos réservations...
          </p>
        ) : loadError ? (
          <div
            role="alert"
            className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
          >
            {loadError}{" "}
            <button
              type="button"
              onClick={loadBookings}
              className="font-semibold underline"
            >
              Réessayer
            </button>
          </div>
        ) : upcoming.length === 0 ? (
          <p className="rounded-2xl bg-white p-4 text-sm text-slate-600">
            Aucun rendez-vous à venir.
          </p>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {upcoming.map((reservation) => {
              const id = reservation.id;
              const confirmed =
                reservation.statut?.toUpperCase() === "CONFIRMED";
              return (
                <article
                  key={id}
                  className="rounded-2xl border border-slate-200 bg-white p-5"
                >
                  <h3 className="font-semibold text-slate-900">
                    {reservation.service?.nom ||
                      reservation.service?.Nom ||
                      `Réservation #${id}`}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600">
                    {formatDate(reservation.date)}
                  </p>
                  <p className="mt-1 text-sm text-slate-600">
                    Statut :{" "}
                    <span className="font-semibold">
                      {reservation.statut || "PENDING"}
                    </span>
                  </p>
                  {confirmed && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => shareLocation(id)}
                        disabled={busyReservation === id}
                        className="rounded-xl bg-cyan-700 px-4 py-2 text-sm font-semibold text-white disabled:opacity-60"
                      >
                        {busyReservation === id
                          ? "Mise à jour..."
                          : "Partager ma position GPS"}
                      </button>
                      <button
                        type="button"
                        onClick={() => updateLocation(id, "DELETE")}
                        disabled={busyReservation === id}
                        className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 disabled:opacity-60"
                      >
                        Arrêter le partage
                      </button>
                      {sharingReservationIds.includes(id) && (
                        <span className="self-center text-xs font-medium text-emerald-700">
                          Position partagée
                        </span>
                      )}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}
        {locationError && (
          <p role="alert" className="mt-4 text-sm text-red-700">
            {locationError}
          </p>
        )}
        {locationNotice && (
          <p role="status" className="mt-4 text-sm text-emerald-700">
            {locationNotice}
          </p>
        )}
      </section>

      <section className="rounded-3xl border border-slate-200 bg-slate-50 p-5 shadow-sm">
        <h2 className="mb-5 text-xl font-semibold text-slate-900">
          Historique des réservations
        </h2>
        {loading ? (
          <p className="rounded-2xl bg-white p-4 text-sm text-slate-600">
            Chargement de l’historique...
          </p>
        ) : loadError ? (
          <p
            role="alert"
            className="rounded-2xl bg-red-50 p-4 text-sm text-red-700"
          >
            {loadError}
          </p>
        ) : history.length === 0 ? (
          <p className="rounded-2xl bg-white p-4 text-sm text-slate-600">
            Votre historique de réservation est vide.
          </p>
        ) : (
          <div className="overflow-x-auto rounded-2xl bg-white">
            <table className="min-w-full divide-y divide-slate-200 text-sm">
              <thead className="bg-slate-100 text-left text-slate-600">
                <tr>
                  <th className="px-4 py-3 font-medium">Service</th>
                  <th className="px-4 py-3 font-medium">Date</th>
                  <th className="px-4 py-3 font-medium">Statut</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {history.map((reservation) => (
                  <tr key={reservation.id}>
                    <td className="px-4 py-3">
                      {reservation.service?.nom ||
                        reservation.service?.Nom ||
                        `#${reservation.id}`}
                    </td>
                    <td className="px-4 py-3">
                      {formatDate(reservation.date)}
                    </td>
                    <td className="px-4 py-3">{reservation.statut || "-"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section className="rounded-3xl border border-slate-200 bg-slate-50 p-5 shadow-sm">
        <h2 className="mb-5 text-xl font-semibold text-slate-900">
          Historique des paiements
        </h2>
        {loading ? (
          <p className="rounded-2xl bg-white p-4 text-sm text-slate-600">
            Chargement des paiements...
          </p>
        ) : loadError ? (
          <p
            role="alert"
            className="rounded-2xl bg-red-50 p-4 text-sm text-red-700"
          >
            {loadError}
          </p>
        ) : payments.length === 0 ? (
          <p className="rounded-2xl bg-white p-4 text-sm text-slate-600">
            Aucun paiement enregistré.
          </p>
        ) : (
          <div className="overflow-x-auto rounded-2xl bg-white">
            <table className="min-w-full divide-y divide-slate-200 text-sm">
              <thead className="bg-slate-100 text-left text-slate-600">
                <tr>
                  <th className="px-4 py-3 font-medium">Date</th>
                  <th className="px-4 py-3 font-medium">Montant</th>
                  <th className="px-4 py-3 font-medium">Mode</th>
                  <th className="px-4 py-3 font-medium">Statut</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {payments.map((payment) => (
                  <tr key={payment.id}>
                    <td className="px-4 py-3">{formatDate(payment.date)}</td>
                    <td className="px-4 py-3">
                      {payment.montant}{" "}
                      {process.env.REACT_APP_STRIPE_CURRENCY || "USD"}
                    </td>
                    <td className="px-4 py-3">{payment.mode || "-"}</td>
                    <td className="px-4 py-3">{payment.statut || "-"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </section>
  );
}
