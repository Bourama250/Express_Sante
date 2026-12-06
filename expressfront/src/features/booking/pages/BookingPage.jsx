import { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import {
  Elements,
  PaymentElement,
  useElements,
  useStripe,
} from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import { useAuth } from "../../auth/hooks/useAuth";
import { createReservation, getReservation } from "../api/bookingApi";
import { getService } from "../../services/api/servicesApi";
import { createPaymentIntent } from "../../payments/api/paymentsApi";

const stripePublishableKey = process.env.REACT_APP_STRIPE_PUBLISHABLE_KEY;
const stripePromise = stripePublishableKey
  ? loadStripe(stripePublishableKey)
  : null;

function CheckoutForm({ reservationId, serviceId, onError, onComplete }) {
  const stripe = useStripe();
  const elements = useElements();
  const [submitting, setSubmitting] = useState(false);

  const submitPayment = async (event) => {
    event.preventDefault();
    if (!stripe || !elements) return;
    setSubmitting(true);
    onError("");

    const returnUrl = new URL("/reserver", window.location.origin);
    returnUrl.searchParams.set("serviceId", serviceId);
    returnUrl.searchParams.set("reservationId", reservationId);
    returnUrl.searchParams.set("payment", "complete");

    try {
      const { error, paymentIntent } = await stripe.confirmPayment({
        elements,
        confirmParams: { return_url: returnUrl.toString() },
        redirect: "if_required",
      });

      if (error) {
        onError(error.message || "Le paiement n’a pas pu être effectué.");
      } else if (["succeeded", "processing"].includes(paymentIntent?.status)) {
        onComplete();
      } else {
        onError(
          "Le paiement n’a pas pu être confirmé. Vérifiez le moyen de paiement ou réessayez.",
        );
      }
    } catch (error) {
      onError(error.message || "Une erreur est survenue pendant le paiement.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={submitPayment} className="mt-5 space-y-4">
      <PaymentElement />
      <button
        type="submit"
        disabled={!stripe || submitting}
        className="w-full rounded-2xl bg-cyan-600 px-4 py-3 font-semibold text-white transition hover:bg-cyan-500 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {submitting
          ? "Paiement en cours..."
          : "Payer et confirmer la réservation"}
      </button>
    </form>
  );
}

export default function BookingFormPage() {
  const { user, loading: authLoading } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const serviceId = searchParams.get("serviceId");
  const returningReservationId = searchParams.get("reservationId");
  const [service, setService] = useState(location.state?.service ?? null);
  const [serviceLoading, setServiceLoading] = useState(
    !location.state?.service,
  );
  const [serviceError, setServiceError] = useState("");
  const [appointmentDate, setAppointmentDate] = useState(
    location.state?.appointmentDate ?? "",
  );
  const [reservationId, setReservationId] = useState(null);
  const [clientSecret, setClientSecret] = useState("");
  const [bookingError, setBookingError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [paymentConfirmed, setPaymentConfirmed] = useState(false);
  const [checkingPayment, setCheckingPayment] = useState(false);
  const [paymentCheckAttempt, setPaymentCheckAttempt] = useState(0);

  const minDateTime = useMemo(() => {
    const now = new Date();
    now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
    return now.toISOString().slice(0, 16);
  }, []);

  useEffect(() => {
    if (service?.id && (!serviceId || String(service.id) === serviceId)) {
      setServiceLoading(false);
      return;
    }
    if (!serviceId) {
      setServiceLoading(false);
      setServiceError("Aucun service n’a été sélectionné.");
      return;
    }
    let active = true;
    getService(serviceId)
      .then(({ data }) => {
        if (active) setService(data);
      })
      .catch((error) => {
        if (active)
          setServiceError(
            error.response?.data?.message ||
              "Impossible de charger ce service.",
          );
      })
      .finally(() => {
        if (active) setServiceLoading(false);
      });
    return () => {
      active = false;
    };
  }, [service, serviceId]);

  useEffect(() => {
    if (
      searchParams.get("payment") !== "complete" ||
      !returningReservationId ||
      !user
    )
      return undefined;
    let active = true;
    let attempts = 0;
    setCheckingPayment(true);
    const checkStatus = async () => {
      try {
        const { data } = await getReservation(returningReservationId);
        if (!active) return;
        if (data.statut?.toUpperCase() === "CONFIRMED") {
          setPaymentConfirmed(true);
          setReservationId(returningReservationId);
          setCheckingPayment(false);
          return;
        }
      } catch {
        if (active)
          setBookingError("Impossible de vérifier l’état de la réservation.");
      }
      attempts += 1;
      if (active && attempts < 15) {
        window.setTimeout(checkStatus, 2000);
      } else if (active) {
        setCheckingPayment(false);
        setReservationId(returningReservationId);
        setBookingError(
          "Le paiement a été envoyé. Sa confirmation peut prendre quelques instants.",
        );
      }
    };
    checkStatus();
    return () => {
      active = false;
    };
  }, [paymentCheckAttempt, returningReservationId, searchParams, user]);

  const continueToPayment = async () => {
    setBookingError("");
    if (!user) return;
    if (user.role?.toLowerCase() !== "patient") {
      setBookingError("Connectez-vous avec un compte patient pour réserver.");
      return;
    }
    if (!stripePublishableKey) {
      setBookingError(
        "Le paiement n’est pas configuré. Veuillez réessayer plus tard.",
      );
      return;
    }
    if (!service?.id || !appointmentDate) {
      setBookingError("Sélectionnez une date et une heure pour continuer.");
      return;
    }
    if (new Date(appointmentDate) <= new Date()) {
      setBookingError("Choisissez une date et une heure dans le futur.");
      return;
    }

    setSubmitting(true);
    try {
      let currentReservationId = reservationId;
      if (!currentReservationId) {
        const date =
          appointmentDate.length === 16
            ? `${appointmentDate}:00`
            : appointmentDate;
        const { data } = await createReservation({
          serviceId: service.id,
          date,
        });
        currentReservationId = data.id;
        if (!currentReservationId)
          throw new Error("La réservation n’a pas retourné d’identifiant.");
        setReservationId(currentReservationId);
      }
      const { data } = await createPaymentIntent(currentReservationId);
      setClientSecret(data.clientSecret);
    } catch (error) {
      setBookingError(
        error.response?.data?.message ||
          error.response?.data?.detail ||
          error.message ||
          "Impossible de démarrer le paiement.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  const resumeLocation = {
    pathname: location.pathname,
    search: location.search,
    state: { ...location.state, appointmentDate },
  };

  if (serviceLoading || authLoading) {
    return (
      <main className="p-8 text-center">Chargement de la réservation...</main>
    );
  }

  if (paymentConfirmed) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-100 px-4">
        <section className="max-w-xl rounded-3xl bg-white p-8 text-center shadow-xl">
          <h1 className="text-3xl font-bold text-emerald-700">
            Réservation confirmée
          </h1>
          <p className="mt-3 text-slate-600">
            Votre paiement a été confirmé et votre service est réservé.
          </p>
          <button
            onClick={() => navigate("/patient")}
            className="mt-6 rounded-xl bg-cyan-600 px-5 py-3 font-semibold text-white"
          >
            Voir mes réservations
          </button>
        </section>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-8 text-slate-900 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl rounded-[28px] bg-white p-5 shadow-xl sm:p-8">
        <span className="rounded-full bg-cyan-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-cyan-700">
          Réservation
        </span>
        <h1 className="mt-4 text-3xl font-bold sm:text-4xl">
          Réservez votre service
        </h1>
        <p className="mt-2 text-slate-600">
          Vérifiez les informations, choisissez une date, puis réglez votre
          réservation en ligne.
        </p>

        {serviceError ? (
          <p
            role="alert"
            className="mt-6 rounded-xl bg-red-50 p-4 text-red-700"
          >
            {serviceError}
          </p>
        ) : (
          <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_0.9fr]">
            <section className="space-y-6">
              <div className="rounded-2xl border border-slate-200 p-5">
                <h2 className="text-xl font-semibold">
                  {service?.nom || service?.Nom}
                </h2>
                {service?.url_img && (
                  <img
                    src={service.url_img}
                    alt={service?.nom || "Service"}
                    className="mt-4 h-52 w-full rounded-xl object-cover"
                  />
                )}
                <p className="mt-3 whitespace-pre-line text-slate-600">
                  {service?.description}
                </p>
                <p className="mt-4 text-lg font-bold">
                  {service?.prix} {process.env.REACT_APP_STRIPE_CURRENCY}
                </p>
              </div>

              <label className="block font-medium">
                Date et heure du rendez-vous
                <input
                  aria-label="Date et heure du rendez-vous"
                  required
                  type="datetime-local"
                  min={minDateTime}
                  value={appointmentDate}
                  onChange={(event) => setAppointmentDate(event.target.value)}
                  className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3"
                />
              </label>

              {!user ? (
                <div className="rounded-2xl bg-cyan-50 p-5">
                  <h2 className="font-semibold">
                    Connectez-vous pour continuer
                  </h2>
                  <p className="mt-1 text-sm text-slate-600">
                    Vous aurez besoin d’un compte patient pour enregistrer et
                    payer cette réservation.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <button
                      onClick={() =>
                        navigate("/login", { state: { from: resumeLocation } })
                      }
                      className="rounded-xl bg-cyan-700 px-4 py-2.5 font-semibold text-white"
                    >
                      Se connecter
                    </button>
                    <button
                      onClick={() =>
                        navigate("/add", { state: { from: resumeLocation } })
                      }
                      className="rounded-xl border border-cyan-700 px-4 py-2.5 font-semibold text-cyan-800"
                    >
                      Créer un compte patient
                    </button>
                  </div>
                </div>
              ) : user.role?.toLowerCase() !== "patient" ? (
                <p
                  role="alert"
                  className="rounded-xl bg-amber-50 p-4 text-amber-800"
                >
                  La réservation est disponible uniquement avec un compte
                  patient.
                </p>
              ) : (
                <>
                  <div className="rounded-2xl bg-slate-50 p-5">
                    <h2 className="font-semibold">Informations du patient</h2>
                    <p className="mt-2">
                      {user.prenom} {user.nom}
                    </p>
                    <p className="text-sm text-slate-600">{user.email}</p>
                  </div>
                  {!clientSecret && !paymentConfirmed && (
                    <button
                      onClick={continueToPayment}
                      disabled={submitting || checkingPayment}
                      className="w-full rounded-xl bg-cyan-600 px-5 py-3 font-semibold text-white disabled:opacity-60"
                    >
                      {submitting
                        ? "Préparation du paiement..."
                        : reservationId
                          ? "Réessayer le paiement"
                          : "Continuer vers le paiement"}
                    </button>
                  )}
                </>
              )}
            </section>

            <aside className="rounded-2xl bg-slate-900 p-5 text-white">
              <h2 className="text-xl font-semibold">Paiement sécurisé</h2>
              <p className="mt-2 text-sm text-slate-300">
                Le montant final est calculé par le serveur à partir du tarif du
                service.
              </p>
              {clientSecret && stripePromise && (
                <Elements stripe={stripePromise} options={{ clientSecret }}>
                  <CheckoutForm
                    reservationId={reservationId}
                    serviceId={service.id}
                    onError={setBookingError}
                    onComplete={() => {
                      setBookingError("");
                      setCheckingPayment(true);
                      const params = new URLSearchParams({
                        serviceId: service.id,
                        reservationId,
                        payment: "complete",
                      });
                      navigate(`/reserver?${params.toString()}`, {
                        replace: true,
                        state: { service },
                      });
                    }}
                  />
                </Elements>
              )}
              {returningReservationId &&
                searchParams.get("payment") === "complete" &&
                !checkingPayment &&
                !paymentConfirmed && (
                  <button
                    type="button"
                    onClick={() => {
                      setBookingError("");
                      setCheckingPayment(true);
                      setPaymentCheckAttempt((attempt) => attempt + 1);
                    }}
                    className="mt-4 w-full rounded-xl border border-cyan-300 px-4 py-3 text-sm font-semibold text-cyan-100"
                  >
                    Vérifier de nouveau le paiement
                  </button>
                )}
              {checkingPayment && (
                <p role="status" className="mt-4 text-sm text-cyan-200">
                  Vérification de la confirmation du paiement...
                </p>
              )}
              {bookingError && (
                <p
                  role="alert"
                  className="mt-4 rounded-xl bg-red-950 p-3 text-sm text-red-200"
                >
                  {bookingError}
                </p>
              )}
            </aside>
          </div>
        )}
      </div>
    </main>
  );
}
