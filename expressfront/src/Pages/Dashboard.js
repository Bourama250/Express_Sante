import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import MapSection from "../composants/MapSection";
import { getUserFromToken } from "../utils/auth";
import { apiFetch } from "../utils/api";

const roleLabels = {
  admin: "Admin",
  patient: "Patient",
  superviseur: "Superviseur",
  agent: "Agent",
};

const roleRoutes = {
  admin: "/admin",
  patient: "/patient",
  superviseur: "/sup",
  agent: "/agentsante",
};

function DashboardShell({
  role,
  title,
  accent,
  cards,
  users,
  onEditUser,
  onDeleteUser,
  loadingUsers,
  usersError,
  searchQuery,
  onSearchQueryChange,
  sortOrder,
  onSortOrderChange,
  services,
  onEditService,
  onDeleteService,
  loadingServices,
  servicesError,
  serviceSearchQuery,
  onServiceSearchQueryChange,
  serviceSortOrder,
  onServiceSortOrderChange,
  currentUser,
  currentUserLoading,
  currentUserError,
  onEditCurrentUser,
  missions,
  onEditMission,
  onDeleteMission,
  loadingMissions,
  missionsError,
  reservations,
  onEditReservation,
  onDeleteReservation,
  loadingReservations,
  reservationsError,
  paiements,
  onEditPaiement,
  onDeletePaiement,
  loadingPaiements,
  paiementsError,
  rapports,
  onEditRapport,
  onDeleteRapport,
  loadingRapports,
  rapportsError,
}) {
  return (
    <div className="min-h-screen bg-slate-100 px-4 py-8 text-slate-900 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl rounded-[28px] border border-slate-200 bg-white/90 p-5 shadow-[0_20px_60px_-30px_rgba(15,23,42,0.35)] backdrop-blur sm:p-8">
        <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <span className="mb-3 inline-flex rounded-full bg-cyan-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-cyan-700">
              {roleLabels[role]}
            </span>
            <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">
              {title}
            </h1>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600">
            Accès autorisé :{" "}
            <span className="font-semibold text-slate-900">
              {roleLabels[role]}
            </span>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {cards.map((card) => (
            <div
              key={card.title}
              className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm"
            >
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
                  {card.title}
                </h2>
                <span
                  className={`rounded-full px-2.5 py-1 text-xs font-semibold ${accent}`}
                >
                  {card.badge}
                </span>
              </div>
              <p className="text-sm leading-6 text-slate-600">{card.text}</p>
            </div>
          ))}
        </div>

        <section className="mt-8 rounded-3xl border border-slate-200 bg-slate-50 p-5 shadow-sm">
          <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-xl font-semibold text-slate-900">
                Mes informations
              </h2>
              <p className="text-sm text-slate-600">
                Consultez et modifiez votre profil personnel.
              </p>
            </div>
            {currentUser && (
              <button
                type="button"
                onClick={() => onEditCurrentUser(currentUser)}
                className="rounded-2xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                Modifier mon profil
              </button>
            )}
          </div>

          {currentUserLoading ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-4 text-sm text-slate-600">
              Chargement de votre profil...
            </div>
          ) : currentUserError ? (
            <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
              Erreur : {currentUserError}
            </div>
          ) : currentUser ? (
            <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
              <div className="rounded-2xl border border-slate-200 bg-white p-4">
                <div className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                  Prénom
                </div>
                <div className="mt-2 text-sm font-semibold text-slate-900">
                  {currentUser.prenom ?? currentUser.firstName ?? "-"}
                </div>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-4">
                <div className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                  Nom
                </div>
                <div className="mt-2 text-sm font-semibold text-slate-900">
                  {currentUser.nom ?? currentUser.lastName ?? "-"}
                </div>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-4">
                <div className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                  Email
                </div>
                <div className="mt-2 text-sm font-semibold text-slate-900">
                  {currentUser.email ?? "-"}
                </div>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-4">
                <div className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                  Rôle
                </div>
                <div className="mt-2 text-sm font-semibold text-slate-900">
                  {roleLabels[currentUser.role] ?? currentUser.role ?? "-"}
                </div>
              </div>
            </div>
          ) : (
            <div className="rounded-2xl border border-slate-200 bg-white p-4 text-sm text-slate-600">
              Profil introuvable pour votre compte.
            </div>
          )}
        </section>

        {/* Only render the admin data lists for admin role */}
        {role === "admin" && (
          <>
            <section className="mt-10 rounded-3xl border border-slate-200 bg-slate-50 p-5 shadow-sm">
              <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="text-xl font-semibold text-slate-900">
                    Liste des utilisateurs
                  </h2>
                  <p className="text-sm text-slate-600">
                    Consultez et modifiez les informations des utilisateurs.
                  </p>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                  <label className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 shadow-sm">
                    <span className="text-slate-500">Recherche</span>
                    <input
                      type="search"
                      value={searchQuery}
                      onChange={(event) =>
                        onSearchQueryChange(event.target.value)
                      }
                      placeholder="Nom, prénom"
                      className="w-48 bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400"
                    />
                  </label>

                  <label className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 shadow-sm">
                    <span className="text-slate-500">Trier par rôle</span>
                    <select
                      value={sortOrder}
                      onChange={(event) =>
                        onSortOrderChange(event.target.value)
                      }
                      className="bg-transparent text-sm text-slate-900 outline-none"
                    >
                      <option value="none">Aucun</option>
                      <option value="asc">A → Z</option>
                      <option value="desc">Z → A</option>
                    </select>
                  </label>
                </div>

                {loadingUsers && (
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-600">
                    Chargement en cours...
                  </span>
                )}
              </div>

              {usersError ? (
                <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                  Erreur : {usersError}
                </div>
              ) : users.length === 0 && !loadingUsers ? (
                <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-600">
                  Aucun utilisateur disponible pour le moment.
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-slate-200 text-sm">
                    <thead className="bg-slate-100 text-left text-slate-600">
                      <tr>
                        <th className="px-4 py-3 font-medium">Prénom</th>
                        <th className="px-4 py-3 font-medium">Nom</th>
                        <th className="px-4 py-3 font-medium">Email</th>
                        <th className="px-4 py-3 font-medium">Rôle</th>
                        <th className="px-4 py-3 font-medium">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 bg-white">
                      {users.map((user) => (
                        <tr
                          key={
                            user.id || user._id || `${user.email}-${user.role}`
                          }
                        >
                          <td className="whitespace-nowrap px-4 py-4 text-slate-900">
                            {user.prenom ?? user.firstName ?? "-"}
                          </td>
                          <td className="whitespace-nowrap px-4 py-4 text-slate-900">
                            {user.nom ?? user.lastName ?? "-"}
                          </td>
                          <td className="whitespace-nowrap px-4 py-4 text-slate-600">
                            {user.email ?? "-"}
                          </td>
                          <td className="whitespace-nowrap px-4 py-4 text-slate-600">
                            {roleLabels[user.role] ?? user.role ?? "-"}
                          </td>
                          <td className="flex gap-2 whitespace-nowrap px-4 py-4">
                            <button
                              type="button"
                              title="Modifier"
                              aria-label="Modifier"
                              onClick={() => onEditUser(user)}
                              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-white transition hover:bg-blue-700"
                            >
                              <span aria-hidden="true">✏️</span>
                            </button>
                            <button
                              type="button"
                              title="Supprimer"
                              aria-label="Supprimer"
                              onClick={() => onDeleteUser(user)}
                              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-red-600 text-white transition hover:bg-red-700"
                            >
                              <span aria-hidden="true">🗑️</span>
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>

            <section className="mt-10 rounded-3xl border border-slate-200 bg-slate-50 p-5 shadow-sm">
              <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="text-xl font-semibold text-slate-900">
                    Liste des services
                  </h2>
                  <p className="text-sm text-slate-600">
                    Consultez et gérez les prestations disponibles.
                  </p>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                  <label className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 shadow-sm">
                    <span className="text-slate-500">Recherche</span>
                    <input
                      type="search"
                      value={serviceSearchQuery}
                      onChange={(event) =>
                        onServiceSearchQueryChange(event.target.value)
                      }
                      placeholder="Nom du service"
                      className="w-48 bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400"
                    />
                  </label>

                  <label className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 shadow-sm">
                    <span className="text-slate-500">Trier par nom</span>
                    <select
                      value={serviceSortOrder}
                      onChange={(event) =>
                        onServiceSortOrderChange(event.target.value)
                      }
                      className="bg-transparent text-sm text-slate-900 outline-none"
                    >
                      <option value="none">Aucun</option>
                      <option value="asc">A → Z</option>
                      <option value="desc">Z → A</option>
                    </select>
                  </label>
                </div>

                {loadingServices && (
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-600">
                    Chargement en cours...
                  </span>
                )}
              </div>

              {servicesError ? (
                <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                  Erreur : {servicesError}
                </div>
              ) : services.length === 0 && !loadingServices ? (
                <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-600">
                  Aucun service disponible pour le moment.
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-slate-200 text-sm">
                    <thead className="bg-slate-100 text-left text-slate-600">
                      <tr>
                        <th className="px-4 py-3 font-medium">Nom</th>
                        <th className="px-4 py-3 font-medium">Prix</th>
                        <th className="px-4 py-3 font-medium">Description</th>
                        <th className="px-4 py-3 font-medium">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 bg-white">
                      {services.map((service) => (
                        <tr
                          key={
                            service.id ||
                            service._id ||
                            service.serviceId ||
                            `${service.nom}-${service.prix}`
                          }
                        >
                          <td className="whitespace-nowrap px-4 py-4 text-slate-900">
                            {service.nom ?? service.Nom ?? "-"}
                          </td>
                          <td className="whitespace-nowrap px-4 py-4 text-slate-600">
                            {service.prix ?? "-"}
                          </td>
                          <td className="max-w-md px-4 py-4 text-slate-600">
                            {service.description ?? "-"}
                          </td>
                          <td className="flex gap-2 whitespace-nowrap px-4 py-4">
                            <button
                              type="button"
                              title="Modifier"
                              aria-label="Modifier"
                              onClick={() => onEditService(service)}
                              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-white transition hover:bg-blue-700"
                            >
                              <span aria-hidden="true">✏️</span>
                            </button>
                            <button
                              type="button"
                              title="Supprimer"
                              aria-label="Supprimer"
                              onClick={() => onDeleteService(service)}
                              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-red-600 text-white transition hover:bg-red-700"
                            >
                              <span aria-hidden="true">🗑️</span>
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>

            <section className="mt-10 rounded-3xl border border-slate-200 bg-slate-50 p-5 shadow-sm">
              <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="text-xl font-semibold text-slate-900">
                    Liste des missions
                  </h2>
                  <p className="text-sm text-slate-600">
                    Consultez et gérez les missions enregistrées.
                  </p>
                </div>
                {loadingMissions && (
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-600">
                    Chargement en cours...
                  </span>
                )}
              </div>

              {missionsError ? (
                <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                  Erreur : {missionsError}
                </div>
              ) : missions.length === 0 && !loadingMissions ? (
                <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-600">
                  Aucune mission disponible pour le moment.
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-slate-200 text-sm">
                    <thead className="bg-slate-100 text-left text-slate-600">
                      <tr>
                        <th className="px-4 py-3 font-medium">Nom</th>
                        <th className="px-4 py-3 font-medium">Description</th>
                        <th className="px-4 py-3 font-medium">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 bg-white">
                      {missions.map((mission) => (
                        <tr
                          key={
                            mission.id ??
                            mission._id ??
                            mission.missionId ??
                            `${mission.nom ?? mission.title ?? "mission"}-${mission.description ?? ""}`
                          }
                        >
                          <td className="whitespace-nowrap px-4 py-4 text-slate-900">
                            {mission.nom ??
                              mission.title ??
                              mission.name ??
                              "-"}
                          </td>
                          <td className="max-w-md px-4 py-4 text-slate-600">
                            {mission.description ?? mission.details ?? "-"}
                          </td>
                          <td className="flex gap-2 whitespace-nowrap px-4 py-4">
                            <button
                              type="button"
                              title="Modifier"
                              aria-label="Modifier"
                              onClick={() => onEditMission(mission)}
                              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-white transition hover:bg-blue-700"
                            >
                              <span aria-hidden="true">✏️</span>
                            </button>
                            <button
                              type="button"
                              title="Supprimer"
                              aria-label="Supprimer"
                              onClick={() => onDeleteMission(mission)}
                              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-red-600 text-white transition hover:bg-red-700"
                            >
                              <span aria-hidden="true">🗑️</span>
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>

            <section className="mt-10 rounded-3xl border border-slate-200 bg-slate-50 p-5 shadow-sm">
              <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="text-xl font-semibold text-slate-900">
                    Liste des réservations
                  </h2>
                  <p className="text-sm text-slate-600">
                    Consultez et gérez les réservations enregistrées.
                  </p>
                </div>
                {loadingReservations && (
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-600">
                    Chargement en cours...
                  </span>
                )}
              </div>

              {reservationsError ? (
                <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                  Erreur : {reservationsError}
                </div>
              ) : reservations.length === 0 && !loadingReservations ? (
                <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-600">
                  Aucune réservation disponible pour le moment.
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-slate-200 text-sm">
                    <thead className="bg-slate-100 text-left text-slate-600">
                      <tr>
                        <th className="px-4 py-3 font-medium">Client</th>
                        <th className="px-4 py-3 font-medium">Date</th>
                        <th className="px-4 py-3 font-medium">Statut</th>
                        <th className="px-4 py-3 font-medium">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 bg-white">
                      {reservations.map((reservation) => (
                        <tr
                          key={
                            reservation.id ??
                            reservation._id ??
                            reservation.reservationId ??
                            `${reservation.client ?? reservation.nom ?? "reservation"}-${reservation.date ?? ""}`
                          }
                        >
                          <td className="whitespace-nowrap px-4 py-4 text-slate-900">
                            {reservation.client ??
                              reservation.nom ??
                              reservation.patient ??
                              "-"}
                          </td>
                          <td className="whitespace-nowrap px-4 py-4 text-slate-600">
                            {reservation.date ?? reservation.createdAt ?? "-"}
                          </td>
                          <td className="whitespace-nowrap px-4 py-4 text-slate-600">
                            {reservation.statut ?? reservation.status ?? "-"}
                          </td>
                          <td className="flex gap-2 whitespace-nowrap px-4 py-4">
                            <button
                              type="button"
                              title="Modifier"
                              aria-label="Modifier"
                              onClick={() => onEditReservation(reservation)}
                              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-white transition hover:bg-blue-700"
                            >
                              <span aria-hidden="true">✏️</span>
                            </button>
                            <button
                              type="button"
                              title="Supprimer"
                              aria-label="Supprimer"
                              onClick={() => onDeleteReservation(reservation)}
                              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-red-600 text-white transition hover:bg-red-700"
                            >
                              <span aria-hidden="true">🗑️</span>
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>

            <section className="mt-10 rounded-3xl border border-slate-200 bg-slate-50 p-5 shadow-sm">
              <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="text-xl font-semibold text-slate-900">
                    Liste des paiements
                  </h2>
                  <p className="text-sm text-slate-600">
                    Consultez et gérez les paiements effectués.
                  </p>
                </div>
                {loadingPaiements && (
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-600">
                    Chargement en cours...
                  </span>
                )}
              </div>

              {paiementsError ? (
                <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                  Erreur : {paiementsError}
                </div>
              ) : paiements.length === 0 && !loadingPaiements ? (
                <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-600">
                  Aucun paiement disponible pour le moment.
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-slate-200 text-sm">
                    <thead className="bg-slate-100 text-left text-slate-600">
                      <tr>
                        <th className="px-4 py-3 font-medium">Montant</th>
                        <th className="px-4 py-3 font-medium">Mode</th>
                        <th className="px-4 py-3 font-medium">Statut</th>
                        <th className="px-4 py-3 font-medium">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 bg-white">
                      {paiements.map((paiement) => (
                        <tr
                          key={
                            paiement.id ??
                            paiement._id ??
                            paiement.paiementId ??
                            `${paiement.montant ?? paiement.amount ?? "paiement"}-${paiement.mode ?? ""}`
                          }
                        >
                          <td className="whitespace-nowrap px-4 py-4 text-slate-900">
                            {paiement.montant ?? paiement.amount ?? "-"}
                          </td>
                          <td className="whitespace-nowrap px-4 py-4 text-slate-600">
                            {paiement.mode ?? paiement.method ?? "-"}
                          </td>
                          <td className="whitespace-nowrap px-4 py-4 text-slate-600">
                            {paiement.statut ?? paiement.status ?? "-"}
                          </td>
                          <td className="flex gap-2 whitespace-nowrap px-4 py-4">
                            <button
                              type="button"
                              title="Modifier"
                              aria-label="Modifier"
                              onClick={() => onEditPaiement(paiement)}
                              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-white transition hover:bg-blue-700"
                            >
                              <span aria-hidden="true">✏️</span>
                            </button>
                            <button
                              type="button"
                              title="Supprimer"
                              aria-label="Supprimer"
                              onClick={() => onDeletePaiement(paiement)}
                              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-red-600 text-white transition hover:bg-red-700"
                            >
                              <span aria-hidden="true">🗑️</span>
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>

            <section className="mt-10 rounded-3xl border border-slate-200 bg-slate-50 p-5 shadow-sm">
              <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="text-xl font-semibold text-slate-900">
                    Liste des rapports
                  </h2>
                  <p className="text-sm text-slate-600">
                    Consultez et gérez les rapports disponibles.
                  </p>
                </div>
                {loadingRapports && (
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-600">
                    Chargement en cours...
                  </span>
                )}
              </div>

              {rapportsError ? (
                <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                  Erreur : {rapportsError}
                </div>
              ) : rapports.length === 0 && !loadingRapports ? (
                <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-600">
                  Aucun rapport disponible pour le moment.
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-slate-200 text-sm">
                    <thead className="bg-slate-100 text-left text-slate-600">
                      <tr>
                        <th className="px-4 py-3 font-medium">Titre</th>
                        <th className="px-4 py-3 font-medium">Description</th>
                        <th className="px-4 py-3 font-medium">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 bg-white">
                      {rapports.map((rapport) => (
                        <tr
                          key={
                            rapport.id ??
                            rapport._id ??
                            rapport.rapportId ??
                            `${rapport.titre ?? rapport.title ?? "rapport"}-${rapport.description ?? ""}`
                          }
                        >
                          <td className="whitespace-nowrap px-4 py-4 text-slate-900">
                            {rapport.titre ??
                              rapport.title ??
                              rapport.nom ??
                              "-"}
                          </td>
                          <td className="max-w-md px-4 py-4 text-slate-600">
                            {rapport.description ?? rapport.details ?? "-"}
                          </td>
                          <td className="flex gap-2 whitespace-nowrap px-4 py-4">
                            <button
                              type="button"
                              title="Modifier"
                              aria-label="Modifier"
                              onClick={() => onEditRapport(rapport)}
                              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-white transition hover:bg-blue-700"
                            >
                              <span aria-hidden="true">✏️</span>
                            </button>
                            <button
                              type="button"
                              title="Supprimer"
                              aria-label="Supprimer"
                              onClick={() => onDeleteRapport(rapport)}
                              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-red-600 text-white transition hover:bg-red-700"
                            >
                              <span aria-hidden="true">🗑️</span>
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          </>
        )}

        <div className="mt-6">
          <MapSection />
        </div>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const currentUser = getUserFromToken();

  const role = currentUser?.role?.toLowerCase() ?? "patient";
  console.log("JWT USER:", currentUser);
  console.log("CURRENT ROLE:", role);
  const panelByRole = {
    admin: {
      title: "Tableau de bord Administrateur",
      accent: "bg-violet-50 text-violet-700",
      cards: [
        {
          title: "Utilisateurs",
          badge: "Live",
          text: "Vue globale sur les patients, agents et superviseurs.",
        },
        {
          title: "Services",
          badge: "Gestion",
          text: "Gestion des prestations et des contenus de service.",
        },
        {
          title: "Rendez-vous",
          badge: "Programmes",
          text: "Suivi des réservations et des horaires planifiés.",
        },
        {
          title: "Alertes",
          badge: "Urgent",
          text: "Notifications administratives et événements critiques.",
        },
      ],
    },
    patient: {
      title: "Tableau de bord Patient",
      accent: "bg-cyan-50 text-cyan-700",
      cards: [
        {
          title: "Mes rendez-vous",
          badge: "À venir",
          text: "Consultation des prochaines réservations et disponibilité.",
        },
        {
          title: "Mes services",
          badge: "Suivi",
          text: "Résumé des services réservés pour votre suivi.",
        },
        {
          title: "Historique",
          badge: "Archive",
          text: "Retrouver les anciennes demandes et visites effectuées.",
        },
        {
          title: "Réservation rapide",
          badge: "Action",
          text: "Lancement rapide d’une nouvelle demande de service.",
        },
      ],
    },
    superviseur: {
      title: "Tableau de bord Superviseur",
      accent: "bg-amber-50 text-amber-700",
      cards: [
        {
          title: "Supervision",
          badge: "Equipe",
          text: "Pilotage des performances et de la qualité d’exécution.",
        },
        {
          title: "Agents",
          badge: "Suivi",
          text: "Mise en place du contrôle et de l’organisation des agents.",
        },
        {
          title: "Planification",
          badge: "Agenda",
          text: "Analyse des plannings et des charges assignées.",
        },
        {
          title: "Signalements",
          badge: "Contrôle",
          text: "Centralisation des incidents et des alertes à traiter.",
        },
      ],
    },
    agent: {
      title: "Tableau de bord Agent",
      accent: "bg-emerald-50 text-emerald-700",
      cards: [
        {
          title: "Agenda",
          badge: "Jour",
          text: "Planning des prises en charge et des interventions à réaliser.",
        },
        {
          title: "Patients assignés",
          badge: "Liste",
          text: "Vue rapide des patients et de leurs informations utiles.",
        },
        {
          title: "Paiements",
          badge: "Traitement",
          text: "Suivi des paiements et des validations de réservation.",
        },
        {
          title: "Notes",
          badge: "Dossier",
          text: "Prise de notes, rappels et suivi opérationnel.",
        },
      ],
    },
  };

  const activePanel = panelByRole[role];

  // Manage admin user and service list state and load status.
  const [users, setUsers] = useState([]);
  const [loadingUsers, setLoadingUsers] = useState(false);
  const [usersError, setUsersError] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOrder, setSortOrder] = useState("none");

  const [services, setServices] = useState([]);
  const [loadingServices, setLoadingServices] = useState(false);
  const [servicesError, setServicesError] = useState(null);
  const [serviceSearchQuery, setServiceSearchQuery] = useState("");
  const [serviceSortOrder, setServiceSortOrder] = useState("none");

  const [currentUserProfile, setCurrentUserProfile] = useState(null);
  const [currentUserLoading, setCurrentUserLoading] = useState(false);
  const [currentUserError, setCurrentUserError] = useState(null);

  const [missions, setMissions] = useState([]);
  const [loadingMissions, setLoadingMissions] = useState(false);
  const [missionsError, setMissionsError] = useState(null);

  const [reservations, setReservations] = useState([]);
  const [loadingReservations, setLoadingReservations] = useState(false);
  const [reservationsError, setReservationsError] = useState(null);

  const [paiements, setPaiements] = useState([]);
  const [loadingPaiements, setLoadingPaiements] = useState(false);
  const [paiementsError, setPaiementsError] = useState(null);

  const [rapports, setRapports] = useState([]);
  const [loadingRapports, setLoadingRapports] = useState(false);
  const [rapportsError, setRapportsError] = useState(null);

  const filteredUsers = users
    .filter((user) => {
      const fullName =
        `${user.nom ?? user.lastName ?? ""} ${user.prenom ?? user.firstName ?? ""}`.toLowerCase();
      return fullName.includes(searchQuery.trim().toLowerCase());
    })
    .sort((a, b) => {
      if (sortOrder === "none") return 0;
      const roleA = (a.role ?? "").toString().toLowerCase();
      const roleB = (b.role ?? "").toString().toLowerCase();
      if (roleA === roleB) return 0;
      return sortOrder === "asc"
        ? roleA < roleB
          ? -1
          : 1
        : roleA > roleB
          ? -1
          : 1;
    });

  const filteredServices = services
    .filter((service) => {
      const serviceName = (service.nom ?? service.Nom ?? "").toLowerCase();
      return serviceName.includes(serviceSearchQuery.trim().toLowerCase());
    })
    .sort((a, b) => {
      if (serviceSortOrder === "none") return 0;
      const serviceA = (a.nom ?? a.Nom ?? "").toString().toLowerCase();
      const serviceB = (b.nom ?? b.Nom ?? "").toString().toLowerCase();
      if (serviceA === serviceB) return 0;
      return serviceSortOrder === "asc"
        ? serviceA < serviceB
          ? -1
          : 1
        : serviceA > serviceB
          ? -1
          : 1;
    });

  useEffect(() => {
    const fetchUsers = async () => {
      setLoadingUsers(true);
      setUsersError(null);

      try {
        const response = await apiFetch("http://localhost:8081/express/users");

        if (!response.ok) {
          throw new Error(`Erreur de chargement (${response.status})`);
        }

        const data = await response.json();
        const normalizedUsers = Array.isArray(data) ? data : [];
        setUsers(normalizedUsers);

        const savedEmail =
          sessionStorage.getItem("loggedInEmail")?.toLowerCase() ?? "";

        if (savedEmail) {
          const matchedUser = normalizedUsers.find((user) => {
            const userEmail = (user.email ?? "").toLowerCase();
            return userEmail === savedEmail;
          });

          if (matchedUser) {
            setCurrentUserProfile(matchedUser);
          } else {
            setCurrentUserProfile(null);
          }
        }
      } catch (error) {
        setUsersError(
          error.message || "Impossible de charger les utilisateurs.",
        );
      } finally {
        setLoadingUsers(false);
      }
    };

    const fetchCurrentUserProfile = async () => {
      const savedEmail =
        sessionStorage.getItem("loggedInEmail")?.toLowerCase() ?? "";

      if (!savedEmail) {
        setCurrentUserError("Utilisateur non identifié.");
        return;
      }

      setCurrentUserLoading(true);
      setCurrentUserError(null);

      try {
        const response = await apiFetch("http://localhost:8081/express/users");

        if (!response.ok) {
          throw new Error(`Erreur de chargement (${response.status})`);
        }

        const data = await response.json();
        const normalizedUsers = Array.isArray(data) ? data : [];
        const matchedUser = normalizedUsers.find((user) => {
          const userEmail = (user.email ?? "").toLowerCase();
          return userEmail === savedEmail;
        });

        setCurrentUserProfile(matchedUser ?? null);
      } catch (error) {
        setCurrentUserError(
          error.message || "Impossible de charger votre profil.",
        );
      } finally {
        setCurrentUserLoading(false);
      }
    };

    const fetchServices = async () => {
      setLoadingServices(true);
      setServicesError(null);

      try {
        const response = await apiFetch(
          "http://localhost:8081/express/service",
        );

        if (!response.ok) {
          throw new Error(`Erreur de chargement (${response.status})`);
        }

        const data = await response.json();
        setServices(Array.isArray(data) ? data : []);
      } catch (error) {
        setServicesError(
          error.message || "Impossible de charger les services.",
        );
      } finally {
        setLoadingServices(false);
      }
    };

    const fetchMissions = async () => {
      setLoadingMissions(true);
      setMissionsError(null);

      try {
        const response = await apiFetch(
          "http://localhost:8081/express/mission",
        );

        if (!response.ok) {
          throw new Error(`Erreur de chargement (${response.status})`);
        }

        const data = await response.json();
        setMissions(Array.isArray(data) ? data : []);
      } catch (error) {
        setMissionsError(
          error.message || "Impossible de charger les missions.",
        );
      } finally {
        setLoadingMissions(false);
      }
    };

    const fetchReservations = async () => {
      setLoadingReservations(true);
      setReservationsError(null);

      try {
        const response = await apiFetch(
          "http://localhost:8081/express/reservation",
        );

        if (!response.ok) {
          throw new Error(`Erreur de chargement (${response.status})`);
        }

        const data = await response.json();
        setReservations(Array.isArray(data) ? data : []);
      } catch (error) {
        setReservationsError(
          error.message || "Impossible de charger les réservations.",
        );
      } finally {
        setLoadingReservations(false);
      }
    };

    const fetchPaiements = async () => {
      setLoadingPaiements(true);
      setPaiementsError(null);

      try {
        const response = await apiFetch(
          "http://localhost:8081/express/paiement",
        );

        if (!response.ok) {
          throw new Error(`Erreur de chargement (${response.status})`);
        }

        const data = await response.json();
        setPaiements(Array.isArray(data) ? data : []);
      } catch (error) {
        setPaiementsError(
          error.message || "Impossible de charger les paiements.",
        );
      } finally {
        setLoadingPaiements(false);
      }
    };

    const fetchRapports = async () => {
      setLoadingRapports(true);
      setRapportsError(null);

      try {
        const response = await apiFetch(
          "http://localhost:8081/express/rapport",
        );

        if (!response.ok) {
          throw new Error(`Erreur de chargement (${response.status})`);
        }

        const data = await response.json();
        setRapports(Array.isArray(data) ? data : []);
      } catch (error) {
        setRapportsError(
          error.message || "Impossible de charger les rapports.",
        );
      } finally {
        setLoadingRapports(false);
      }
    };

    fetchUsers();
    fetchCurrentUserProfile();

    if (role === "admin") {
      fetchServices();
      fetchMissions();
      fetchReservations();
      fetchPaiements();
      fetchRapports();
    }
  }, [role]);

  const getUserId = (user) => user.id ?? user._id ?? user.userId ?? null;
  const getServiceId = (service) =>
    service.id ?? service._id ?? service.serviceId ?? null;
  const getMissionId = (mission) =>
    mission.id ?? mission._id ?? mission.missionId ?? null;
  const getReservationId = (reservation) =>
    reservation.id ?? reservation._id ?? reservation.reservationId ?? null;
  const getPaiementId = (paiement) =>
    paiement.id ?? paiement._id ?? paiement.paiementId ?? null;
  const getRapportId = (rapport) =>
    rapport.id ?? rapport._id ?? rapport.rapportId ?? null;

  const handleEditUser = (user) => {
    const userId = getUserId(user);
    if (!userId) {
      console.error("Impossible de modifier : id utilisateur manquant", user);
      return;
    }

    navigate(`/add?userId=${encodeURIComponent(userId)}`);
  };

  const handleEditCurrentUser = (user) => {
    const userId = getUserId(user);
    if (!userId) {
      console.error("Impossible de modifier : id utilisateur manquant", user);
      return;
    }

    navigate(`/add?userId=${encodeURIComponent(userId)}`);
  };

  const handleDeleteUser = async (user) => {
    const userId = getUserId(user);
    if (!userId) {
      console.error("Impossible de supprimer : id utilisateur manquant", user);
      return;
    }

    const confirmed = window.confirm(
      `Confirmer la suppression de l'utilisateur ${user.prenom ?? user.firstName ?? ""} ${user.nom ?? user.lastName ?? ""} ?`,
    );

    if (!confirmed) {
      return;
    }

    try {
      const response = await apiFetch(
        `http://localhost:8081/express/user/${encodeURIComponent(userId)}`,
        {
          method: "DELETE",
        },
      );

      if (!response.ok) {
        throw new Error(`Erreur de suppression (${response.status})`);
      }

      setUsers((prevUsers) =>
        prevUsers.filter((existingUser) => getUserId(existingUser) !== userId),
      );
    } catch (error) {
      console.error("Erreur lors de la suppression de l'utilisateur :", error);
      setUsersError(error.message || "Impossible de supprimer l'utilisateur.");
    }
  };

  const handleEditService = (service) => {
    const serviceId = getServiceId(service);
    if (!serviceId) {
      console.error("Impossible de modifier : id service manquant", service);
      return;
    }

    navigate(`/addservice?serviceId=${encodeURIComponent(serviceId)}`);
  };

  const handleDeleteService = async (service) => {
    const serviceId = getServiceId(service);
    if (!serviceId) {
      console.error("Impossible de supprimer : id service manquant", service);
      return;
    }

    const confirmed = window.confirm(
      `Confirmer la suppression du service ${service.nom ?? service.Nom ?? ""} ?`,
    );

    if (!confirmed) {
      return;
    }

    try {
      const response = await apiFetch(
        `http://localhost:8081/express/service/${encodeURIComponent(serviceId)}`,
        {
          method: "DELETE",
        },
      );

      if (!response.ok) {
        throw new Error(`Erreur de suppression (${response.status})`);
      }

      setServices((prevServices) =>
        prevServices.filter(
          (existingService) => getServiceId(existingService) !== serviceId,
        ),
      );
    } catch (error) {
      console.error("Erreur lors de la suppression du service :", error);
      setServicesError(error.message || "Impossible de supprimer le service.");
    }
  };

  const handleEditMission = (mission) => {
    const missionId = getMissionId(mission);
    if (!missionId) {
      console.error("Impossible de modifier : id mission manquant", mission);
      return;
    }

    navigate(`/addmission?missionId=${encodeURIComponent(missionId)}`);
  };

  const handleDeleteMission = async (mission) => {
    const missionId = getMissionId(mission);
    if (!missionId) {
      console.error("Impossible de supprimer : id mission manquant", mission);
      return;
    }

    const confirmed = window.confirm(
      `Confirmer la suppression de la mission ${mission.nom ?? mission.title ?? ""} ?`,
    );

    if (!confirmed) {
      return;
    }

    try {
      const response = await apiFetch(
        `http://localhost:8081/express/mission/${encodeURIComponent(missionId)}`,
        {
          method: "DELETE",
        },
      );

      if (!response.ok) {
        throw new Error(`Erreur de suppression (${response.status})`);
      }

      setMissions((prevMissions) =>
        prevMissions.filter(
          (existingMission) => getMissionId(existingMission) !== missionId,
        ),
      );
    } catch (error) {
      console.error("Erreur lors de la suppression de la mission :", error);
      setMissionsError(error.message || "Impossible de supprimer la mission.");
    }
  };

  const handleEditReservation = (reservation) => {
    const reservationId = getReservationId(reservation);
    if (!reservationId) {
      console.error(
        "Impossible de modifier : id réservation manquant",
        reservation,
      );
      return;
    }

    navigate(`/reservation?reservationId=${encodeURIComponent(reservationId)}`);
  };

  const handleDeleteReservation = async (reservation) => {
    const reservationId = getReservationId(reservation);
    if (!reservationId) {
      console.error(
        "Impossible de supprimer : id réservation manquant",
        reservation,
      );
      return;
    }

    const confirmed = window.confirm(
      `Confirmer la suppression de la réservation ${reservation.client ?? reservation.nom ?? ""} ?`,
    );

    if (!confirmed) {
      return;
    }

    try {
      const response = await apiFetch(
        `http://localhost:8081/express/reservation/${encodeURIComponent(reservationId)}`,
        {
          method: "DELETE",
        },
      );

      if (!response.ok) {
        throw new Error(`Erreur de suppression (${response.status})`);
      }

      setReservations((prevReservations) =>
        prevReservations.filter(
          (existingReservation) =>
            getReservationId(existingReservation) !== reservationId,
        ),
      );
    } catch (error) {
      console.error("Erreur lors de la suppression de la réservation :", error);
      setReservationsError(
        error.message || "Impossible de supprimer la réservation.",
      );
    }
  };

  const handleEditPaiement = (paiement) => {
    const paiementId = getPaiementId(paiement);
    if (!paiementId) {
      console.error("Impossible de modifier : id paiement manquant", paiement);
      return;
    }

    navigate(`/paiement?paiementId=${encodeURIComponent(paiementId)}`);
  };

  const handleDeletePaiement = async (paiement) => {
    const paiementId = getPaiementId(paiement);
    if (!paiementId) {
      console.error("Impossible de supprimer : id paiement manquant", paiement);
      return;
    }

    const confirmed = window.confirm(
      `Confirmer la suppression du paiement ${paiement.montant ?? paiement.amount ?? ""} ?`,
    );

    if (!confirmed) {
      return;
    }

    try {
      const response = await apiFetch(
        `http://localhost:8081/express/paiement/${encodeURIComponent(paiementId)}`,
        {
          method: "DELETE",
        },
      );

      if (!response.ok) {
        throw new Error(`Erreur de suppression (${response.status})`);
      }

      setPaiements((prevPaiements) =>
        prevPaiements.filter(
          (existingPaiement) => getPaiementId(existingPaiement) !== paiementId,
        ),
      );
    } catch (error) {
      console.error("Erreur lors de la suppression du paiement :", error);
      setPaiementsError(
        error.message || "Impossible de supprimer le paiement.",
      );
    }
  };

  const handleEditRapport = (rapport) => {
    const rapportId = getRapportId(rapport);
    if (!rapportId) {
      console.error("Impossible de modifier : id rapport manquant", rapport);
      return;
    }

    navigate(`/rapport?rapportId=${encodeURIComponent(rapportId)}`);
  };

  const handleDeleteRapport = async (rapport) => {
    const rapportId = getRapportId(rapport);
    if (!rapportId) {
      console.error("Impossible de supprimer : id rapport manquant", rapport);
      return;
    }

    const confirmed = window.confirm(
      `Confirmer la suppression du rapport ${rapport.titre ?? rapport.title ?? ""} ?`,
    );

    if (!confirmed) {
      return;
    }

    try {
      const response = await apiFetch(
        `http://localhost:8081/express/rapport/${encodeURIComponent(rapportId)}`,
        {
          method: "DELETE",
        },
      );

      if (!response.ok) {
        throw new Error(`Erreur de suppression (${response.status})`);
      }

      setRapports((prevRapports) =>
        prevRapports.filter(
          (existingRapport) => getRapportId(existingRapport) !== rapportId,
        ),
      );
    } catch (error) {
      console.error("Erreur lors de la suppression du rapport :", error);
      setRapportsError(error.message || "Impossible de supprimer le rapport.");
    }
  };

  return (
    <DashboardShell
      role={role}
      title={activePanel.title}
      accent={activePanel.accent}
      cards={activePanel.cards}
      users={role === "admin" ? filteredUsers : []}
      onEditUser={handleEditUser}
      onDeleteUser={handleDeleteUser}
      loadingUsers={loadingUsers}
      usersError={usersError}
      searchQuery={searchQuery}
      onSearchQueryChange={setSearchQuery}
      sortOrder={sortOrder}
      onSortOrderChange={setSortOrder}
      currentUser={currentUserProfile}
      currentUserLoading={currentUserLoading}
      currentUserError={currentUserError}
      onEditCurrentUser={handleEditCurrentUser}
      services={role === "admin" ? filteredServices : []}
      onEditService={handleEditService}
      onDeleteService={handleDeleteService}
      loadingServices={loadingServices}
      servicesError={servicesError}
      serviceSearchQuery={serviceSearchQuery}
      onServiceSearchQueryChange={setServiceSearchQuery}
      serviceSortOrder={serviceSortOrder}
      onServiceSortOrderChange={setServiceSortOrder}
      missions={role === "admin" ? missions : []}
      onEditMission={handleEditMission}
      onDeleteMission={handleDeleteMission}
      loadingMissions={loadingMissions}
      missionsError={missionsError}
      reservations={role === "admin" ? reservations : []}
      onEditReservation={handleEditReservation}
      onDeleteReservation={handleDeleteReservation}
      loadingReservations={loadingReservations}
      reservationsError={reservationsError}
      paiements={role === "admin" ? paiements : []}
      onEditPaiement={handleEditPaiement}
      onDeletePaiement={handleDeletePaiement}
      loadingPaiements={loadingPaiements}
      paiementsError={paiementsError}
      rapports={role === "admin" ? rapports : []}
      onEditRapport={handleEditRapport}
      onDeleteRapport={handleDeleteRapport}
      loadingRapports={loadingRapports}
      rapportsError={rapportsError}
    />
  );
}
