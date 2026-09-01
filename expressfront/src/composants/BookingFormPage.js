import { useState } from "react";
import axios from "axios";
import { useLocation } from "react-router-dom";
import Ajoutpatient from "./Ajoutpatient";
import PaiementCard from "./PaiementCard";

export default function BookingFormPage() {
  const location = useLocation();
  const bookedService = location.state?.service;
  const appointmentDay = location.state?.appointmentDay;
  const appointmentHour = location.state?.appointmentHour;
  const appointmentMonth = location.state?.appointmentMonth;
  const appointmentYear = location.state?.appointmentYear;

  const MONTHS = [
    "Janvier",
    "Février",
    "Mars",
    "Avril",
    "Mai",
    "Juin",
    "Juillet",
    "Août",
    "Septembre",
    "Octobre",
    "Novembre",
    "Décembre",
  ];

  const formattedAppointment =
    appointmentDay && appointmentMonth != null && appointmentYear
      ? `${appointmentDay} ${MONTHS[appointmentMonth].toLowerCase()} ${appointmentYear} à ${appointmentHour ?? "--:--"}`
      : "Date de réservation non définie";

  const [showResult, setShowResult] = useState(false);
  const [isSuccess, setIsSuccess] = useState(true);
  const [hasAccount, setHasAccount] = useState(true);
  const [showPaymentOptions, setShowPaymentOptions] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState(null);
  const [customerData, setCustomerData] = useState({
    nom: "",
    email: "",
    telephone: "",
    adresse: "",
  });
  const [resolvedUserId, setResolvedUserId] = useState(null);
  const [userResolutionError, setUserResolutionError] = useState("");
  const [isResolvingUser, setIsResolvingUser] = useState(false);

  const handleCustomerChange = (event) => {
    const { name, value } = event.target;
    setCustomerData((prev) => ({ ...prev, [name]: value }));
  };

  const extractUserId = (payload) => {
    if (!payload) {
      return null;
    }

    if (typeof payload === "number") {
      return payload;
    }

    if (payload.id != null) {
      return payload.id;
    }

    if (payload.userId != null) {
      return payload.userId;
    }

    if (payload.user?.id != null) {
      return payload.user.id;
    }

    if (payload.data?.id != null) {
      return payload.data.id;
    }

    if (payload.data?.user?.id != null) {
      return payload.data.user.id;
    }

    if (payload.data?.userId != null) {
      return payload.data.userId;
    }

    if (Array.isArray(payload) && payload.length > 0) {
      return extractUserId(payload[0]);
    }

    return null;
  };

  const resolveUserId = async (payload) => {
    const searchParams = new URLSearchParams();

    if (payload.email) {
      searchParams.set("email", payload.email);
    }
    if (payload.nom) {
      searchParams.set("nom", payload.nom);
    }
    if (payload.telephone) {
      searchParams.set("telephone", payload.telephone);
    }

    try {
      const lookupResponse = await axios.get(
        "http://localhost:8081/express/userse",
        {
          params: Object.fromEntries(searchParams.entries()),
        },
      );

      const existingUserId = extractUserId(lookupResponse.data);
      if (existingUserId) {
        return existingUserId;
      }
    } catch (error) {
      console.warn(
        "Aucun utilisateur trouvé via la recherche, création en cours.",
        error,
      );
    }

    const createPayload = {
      ...payload,
      role: payload.role || "patient",
    };

    const createResponse = await axios.post(
      "http://localhost:8081/express/user",
      createPayload,
    );

    const createdUserId = extractUserId(createResponse.data);
    if (createdUserId) {
      const profileResponse = await axios.get(
        `http://localhost:8081/express/user/${encodeURIComponent(createdUserId)}`,
      );
      return extractUserId(profileResponse.data) ?? createdUserId;
    }

    throw new Error("Impossible de récupérer l'identifiant utilisateur.");
  };

  const buildReservationDate = () => {
    if (!appointmentDay || appointmentMonth == null || !appointmentYear) {
      return null;
    }

    const monthIndex = String(appointmentMonth + 1).padStart(2, "0");
    const day = String(appointmentDay).padStart(2, "0");
    const time = appointmentHour ?? "00:00";

    return `${appointmentYear}-${monthIndex}-${day}T${time}:00`;
  };

  const handleReserve = async () => {
    setIsResolvingUser(true);
    setUserResolutionError("");

    try {
      let userId = resolvedUserId;

      if (hasAccount) {
        userId = await resolveUserId({
          ...customerData,
          role: "patient",
        });
      }

      if (!userId) {
        throw new Error(
          "Veuillez d'abord créer le compte utilisateur avant la réservation.",
        );
      }

      const reservationDate = buildReservationDate();
      if (!reservationDate) {
        throw new Error("Veuillez sélectionner une date de réservation.");
      }

      if (!bookedService?.id) {
        throw new Error(
          "Veuillez sélectionner un service avant la réservation.",
        );
      }

      await axios.post("http://localhost:8081/express/reservation", {
        serviceId: bookedService.id,
        date: reservationDate,
        userId,
      });

      setResolvedUserId(userId);
      setIsSuccess(true);
      setShowResult(true);
    } catch (error) {
      console.error("Erreur lors de la résolution de l'utilisateur :", error);
      setResolvedUserId(null);
      setUserResolutionError(
        error.message || "Impossible de récupérer l'identifiant utilisateur.",
      );
      setIsSuccess(false);
      setShowResult(true);
    } finally {
      setIsResolvingUser(false);
    }
  };

  const handleUserResolved = (userId) => {
    setResolvedUserId(userId);
  };

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-8 text-slate-900 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl rounded-[28px] border border-slate-200 bg-white/90 p-5 shadow-[0_20px_60px_-30px_rgba(15,23,42,0.35)] backdrop-blur sm:p-8">
        <div className="mb-8">
          <span className="mb-3 inline-flex rounded-full bg-cyan-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-cyan-700">
            Réservation
          </span>
          <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">
            Formulaire de réservation
          </h1>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            Remplissez vos coordonnées pour finir la réservation
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.3fr_0.9fr]">
          <section className="rounded-3xl border border-slate-200 bg-slate-50 p-4 sm:p-6">
            <div className="mb-5 rounded-2xl bg-white p-4 shadow-sm">
              <h2 className="text-lg font-semibold text-slate-900">
                Détails du client
              </h2>
              <div className="mt-4 flex flex-wrap gap-3">
                <button
                  type="button"
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                    hasAccount
                      ? "bg-cyan-600 text-white shadow-lg shadow-cyan-600/20"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                  onClick={() => setHasAccount(true)}
                >
                  Oui
                </button>
                <button
                  type="button"
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                    !hasAccount
                      ? "bg-cyan-600 text-white shadow-lg shadow-cyan-600/20"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                  onClick={() => setHasAccount(false)}
                >
                  Non
                </button>
              </div>
            </div>

            {hasAccount ? (
              <form className="space-y-4 rounded-3xl bg-white p-4 shadow-sm sm:p-5">
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block text-sm font-medium text-slate-700">
                    Nom *
                    <input
                      type="text"
                      name="nom"
                      value={customerData.nom}
                      onChange={handleCustomerChange}
                      className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-cyan-400 focus:bg-white"
                    />
                  </label>
                  <label className="block text-sm font-medium text-slate-700">
                    Email *
                    <input
                      type="email"
                      name="email"
                      value={customerData.email}
                      onChange={handleCustomerChange}
                      className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-cyan-400 focus:bg-white"
                    />
                  </label>
                </div>

                <label className="block text-sm font-medium text-slate-700">
                  Téléphone *
                  <div className="mt-2 flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-3 transition focus-within:border-cyan-400 focus-within:bg-white">
                    <span className="text-lg">🇲🇱</span>
                    <input
                      type="tel"
                      name="telephone"
                      value={customerData.telephone}
                      onChange={handleCustomerChange}
                      className="w-full bg-transparent py-3 outline-none"
                    />
                  </div>
                </label>

                <label className="block text-sm font-medium text-slate-700">
                  Adresse / informations complémentaires
                  <input
                    type="text"
                    name="adresse"
                    value={customerData.adresse}
                    onChange={handleCustomerChange}
                    className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-cyan-400 focus:bg-white"
                  />
                </label>
              </form>
            ) : (
              <div className="rounded-3xl bg-white p-3 shadow-sm sm:p-4">
                <Ajoutpatient compact onUserResolved={handleUserResolved} />
              </div>
            )}
          </section>

          <aside className="rounded-3xl bg-slate-900 p-5 text-white shadow-[0_20px_60px_-30px_rgba(15,23,42,0.9)] sm:p-6">
            <h3 className="text-xl font-semibold">Détails de la réservation</h3>

            <div className="mt-5 rounded-2xl bg-white/10 p-4">
              <p className="text-sm text-cyan-200">
                {bookedService?.Nom ||
                  bookedService?.nom ||
                  "Service non sélectionné"}
              </p>
              <p className="mt-2 text-base font-semibold">
                {formattedAppointment}
              </p>
              <div className="mt-3 space-y-2 text-sm text-slate-200">
                {bookedService?.description && (
                  <p>{bookedService.description}</p>
                )}
                {bookedService?.prix != null && (
                  <p>Prix : {bookedService.prix}</p>
                )}
                {bookedService?.id && <p>ID : {bookedService.id}</p>}
              </div>
              <button
                type="button"
                className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-cyan-300 transition hover:text-cyan-200"
              >
                Afficher les détails
                <span>⌄</span>
              </button>
            </div>

            <div className="mt-6 rounded-2xl bg-white/10 p-4">
              <div className="flex items-center justify-between gap-3">
                <h4 className="text-base font-semibold">Détails du paiement</h4>
                <button
                  type="button"
                  className="text-sm font-semibold text-cyan-300 transition hover:text-cyan-200"
                  onClick={() => setShowPaymentOptions(!showPaymentOptions)}
                >
                  À partir de
                </button>
              </div>

              {showPaymentOptions && (
                <div className="mt-4 grid gap-3">
                  {[
                    { key: "cash", label: "Orange Money" },
                    { key: "mobile", label: "Mobile cash" },
                    { key: "card", label: "Wave Money" },
                    { key: "bank", label: "Carte Banquaire" },
                  ].map((option) => (
                    <button
                      type="button"
                      key={option.key}
                      className={`flex items-center gap-3 rounded-2xl border px-3 py-3 text-left transition ${
                        selectedPayment === option.key
                          ? "border-cyan-400 bg-cyan-500/10"
                          : "border-slate-700 bg-slate-800/70 hover:border-slate-500"
                      }`}
                      onClick={() => setSelectedPayment(option.key)}
                    >
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-sm font-bold">
                        {option.label.charAt(0)}
                      </span>
                      <span className="text-sm font-medium text-white">
                        {option.label}
                      </span>
                    </button>
                  ))}
                </div>
              )}

              {selectedPayment && (
                <div className="mt-4 rounded-2xl bg-slate-800 p-4 text-sm text-slate-200">
                  {selectedPayment === "cash" && (
                    <p>
                      Numéro de paiement :{" "}
                      <strong className="text-white">+223 70 78 20 78</strong>
                    </p>
                  )}
                  {selectedPayment === "mobile" && (
                    <p>
                      Numéro Mobile Money :{" "}
                      <strong className="text-white">+223 76 12 34 56</strong>
                    </p>
                  )}
                  {selectedPayment === "card" && (
                    <p>
                      Numéro Mobile Money :{" "}
                      <strong className="text-white">+223 76 78 10 78</strong>
                    </p>
                  )}
                  {selectedPayment === "bank" && (
                    <div className="mt-3">
                      <PaiementCard amount={5000} />
                    </div>
                  )}
                </div>
              )}
            </div>

            <button
              type="button"
              className="mt-5 w-full rounded-2xl border border-slate-700 bg-white/5 px-4 py-3 text-sm font-semibold text-slate-100 transition hover:border-cyan-400 hover:text-cyan-200"
            >
              Voir la politique
            </button>

            <button
              type="button"
              className="mt-4 w-full rounded-2xl bg-cyan-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-cyan-400"
              onClick={handleReserve}
              disabled={isResolvingUser}
            >
              {isResolvingUser ? "Résolution en cours..." : "Réserver"}
            </button>
            {userResolutionError && (
              <p className="mt-3 text-sm text-rose-300">
                {userResolutionError}
              </p>
            )}
          </aside>
        </div>

        {showResult && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 px-4">
            <div className="w-full max-w-md rounded-3xl bg-white p-6 text-center shadow-2xl">
              <p className="text-lg font-semibold text-slate-900">
                {isSuccess
                  ? `Le service a été réservé avec succès${resolvedUserId ? ` (ID utilisateur : ${resolvedUserId})` : ""}`
                  : "Le service n'a pas été réservé, veuillez réessayer"}
              </p>
              <button
                type="button"
                className="mt-5 rounded-2xl bg-cyan-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-cyan-500"
                onClick={() => setShowResult(false)}
              >
                Ok
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
