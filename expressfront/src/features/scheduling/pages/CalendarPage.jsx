import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function SchedulePage() {
  const navigate = useNavigate();
  const location = useLocation();
  const bookedService = location.state?.service;

  const Navigation = () => {
    navigate("/reserver", {
      state: {
        service: bookedService,
        appointmentDay: selectedDay,
        appointmentHour: selectedHour,
        appointmentMonth: month,
        appointmentYear: year,
      },
    });
  };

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

  const DAYS = ["lun.", "mar.", "mer.", "jeu.", "ven.", "sam.", "dim."];

  const today = new Date();

  /* ✅ DATE COURANTE PAR DÉFAUT */
  const [selectedDay, setSelectedDay] = useState(today.getDate());
  const [selectedHour, setSelectedHour] = useState("16:30");
  const [showDetails, setShowDetails] = useState(false);

  const [currentDate, setCurrentDate] = useState(
    new Date(today.getFullYear(), today.getMonth(), 1),
  );

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDay = new Date(year, month, 1).getDay() || 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const isCurrentMonth =
    year === today.getFullYear() && month === today.getMonth();
  const isFutureMonth =
    year > today.getFullYear() ||
    (year === today.getFullYear() && month > today.getMonth());

  const availableDays = isFutureMonth
    ? Array.from({ length: daysInMonth }, (_, i) => i + 1)
    : isCurrentMonth
      ? Array.from({ length: daysInMonth }, (_, i) => i + 1).filter(
          (day) => day >= today.getDate(),
        )
      : [];

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-8 text-slate-900 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl rounded-[28px] border border-slate-200 bg-white/90 p-5 shadow-[0_20px_60px_-30px_rgba(15,23,42,0.35)] backdrop-blur sm:p-8">
        <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="mb-3 inline-flex rounded-full bg-cyan-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-cyan-700">
              Réservation
            </span>
            <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">
              Programmer votre service
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
              Consultez nos disponibilités et réservez la date et l'heure qui
              vous conviennent.
            </p>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.5fr_0.9fr]">
          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-4 sm:p-6">
            <div className="mb-5 flex flex-col gap-3 rounded-2xl bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-lg font-semibold text-slate-900">
                  Sélectionnez une date et une heure
                </h2>
                <span className="text-xs text-slate-500">
                  heure moyenne de Greenwich (UTC)
                </span>
              </div>
            </div>

            <div className="rounded-3xl bg-white p-4 shadow-sm sm:p-5">
              <div className="mb-4 flex items-center justify-between gap-3">
                <button
                  type="button"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-xl text-slate-700 transition hover:border-cyan-300 hover:bg-cyan-50 hover:text-cyan-700"
                  onClick={() => setCurrentDate(new Date(year, month - 1, 1))}
                >
                  ‹
                </button>

                <span className="text-base font-semibold text-slate-800 sm:text-lg">
                  {MONTHS[month]} {year}
                </span>

                <button
                  type="button"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-xl text-slate-700 transition hover:border-cyan-300 hover:bg-cyan-50 hover:text-cyan-700"
                  onClick={() => setCurrentDate(new Date(year, month + 1, 1))}
                >
                  ›
                </button>
              </div>

              <div className="grid grid-cols-7 gap-2 text-center text-xs font-semibold uppercase tracking-wide text-slate-500">
                {DAYS.map((d) => (
                  <div key={d} className="py-2">
                    {d}
                  </div>
                ))}

                {[...Array(firstDay - 1)].map((_, i) => (
                  <div key={`empty-${i}`} className="h-12 rounded-2xl" />
                ))}

                {[...Array(daysInMonth)].map((_, i) => {
                  const day = i + 1;
                  const available = availableDays.includes(day);

                  return (
                    <button
                      type="button"
                      key={day}
                      className={`relative flex h-12 items-center justify-center rounded-2xl border text-sm font-semibold transition ${
                        available
                          ? "border-transparent bg-slate-100 text-slate-800 hover:border-cyan-300 hover:bg-cyan-50"
                          : "border-slate-100 bg-slate-50 text-slate-300"
                      } ${
                        day === selectedDay
                          ? "border-cyan-500 bg-cyan-500 text-white shadow-lg shadow-cyan-500/20"
                          : ""
                      }`}
                      onClick={() => available && setSelectedDay(day)}
                    >
                      {day}
                      {available && (
                        <span className="absolute bottom-1.5 h-1.5 w-1.5 rounded-full bg-cyan-500" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-5 rounded-3xl bg-white p-4 shadow-sm sm:p-5">
              <p className="mb-3 text-sm font-medium text-slate-700">
                Disponibilité pour le {selectedDay}{" "}
                {MONTHS[month].toLowerCase()} {year}
              </p>

              <div className="flex flex-wrap gap-3">
                {["16:30", "17:00", "17:30"].map((h) => (
                  <button
                    type="button"
                    key={h}
                    className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                      h === selectedHour
                        ? "bg-cyan-600 text-white shadow-lg shadow-cyan-600/20"
                        : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                    }`}
                    onClick={() => setSelectedHour(h)}
                  >
                    {h}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <aside className="rounded-3xl bg-slate-900 p-5 text-white shadow-[0_20px_60px_-30px_rgba(15,23,42,0.9)] sm:p-6">
            <h3 className="text-xl font-semibold">Préférences</h3>

            <div className="mt-5">
              <label className="mb-2 block text-sm font-medium text-slate-300">
                Prestations*
              </label>
              <select className="w-full rounded-2xl border border-slate-700 bg-slate-800 px-4 py-3 text-sm text-white outline-none ring-0 transition focus:border-cyan-400">
                <option className="bg-slate-900">—</option>
                <option className="bg-slate-900">Soins infirmiers</option>
              </select>
            </div>

            <div className="mt-6 rounded-2xl bg-white/10 p-4">
              <h4 className="text-base font-semibold">Détails du service</h4>
              {bookedService ? (
                <div className="mt-3 space-y-2 text-sm text-slate-200">
                  <p>
                    <span className="font-semibold text-white">Nom :</span>{" "}
                    {bookedService?.Nom || bookedService?.nom || "—"}
                  </p>
                  <p>
                    <span className="font-semibold text-white">
                      Description :
                    </span>{" "}
                    {bookedService?.description || "—"}
                  </p>
                  <p>
                    <span className="font-semibold text-white">Prix :</span>{" "}
                    {bookedService?.prix ?? "—"}
                  </p>
                  <p>
                    <span className="font-semibold text-white">ID :</span>{" "}
                    {bookedService?.id ?? bookedService?._id ?? "—"}
                  </p>
                </div>
              ) : (
                <p className="mt-3 text-sm text-slate-200">
                  Sélectionnez un service pour afficher les détails ici.
                </p>
              )}

              {showDetails && (
                <p className="mt-3 rounded-xl bg-white/10 px-3 py-2 text-sm text-cyan-100">
                  {selectedDay} {MONTHS[month].toLowerCase()} {year} à{" "}
                  {selectedHour}
                </p>
              )}

              <button
                type="button"
                className="mt-4 text-sm font-semibold text-cyan-300 transition hover:text-cyan-200"
                onClick={() => setShowDetails(!showDetails)}
              >
                {showDetails ? "Masquer les détails" : "Afficher plus"}
              </button>
            </div>

            <button
              type="button"
              className="mt-6 w-full rounded-2xl bg-cyan-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-cyan-400"
              onClick={Navigation}
            >
              Suivant
            </button>
          </aside>
        </div>
      </div>
    </div>
  );
}
