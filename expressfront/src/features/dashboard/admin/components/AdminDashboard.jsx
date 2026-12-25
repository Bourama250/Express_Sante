import { roleLabels } from "../../dashboardConfig";

export default function AdminDashboard({
  users,
  onCreateEntity,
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
  missions,
  onEditMission,
  onDeleteMission,
  loadingMissions,
  missionsError,
  blogs,
  onEditBlog,
  onDeleteBlog,
  loadingBlogs,
  blogsError,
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
    <>
            <section id="users" className="mt-10 scroll-mt-24 rounded-3xl border border-slate-200 bg-slate-50 p-5 shadow-sm">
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
                  <button
                    type="button"
                    onClick={() => onCreateEntity("user")}
                    className="rounded-xl bg-violet-600 px-4 py-2 text-sm font-semibold text-white hover:bg-violet-700"
                  >
                    Créer un utilisateur
                  </button>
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

            <section id="services" className="mt-10 scroll-mt-24 rounded-3xl border border-slate-200 bg-slate-50 p-5 shadow-sm">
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
                  <button
                    type="button"
                    onClick={() => onCreateEntity("service")}
                    className="rounded-xl bg-violet-600 px-4 py-2 text-sm font-semibold text-white hover:bg-violet-700"
                  >
                    Créer un service
                  </button>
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

            <section id="missions" className="mt-10 scroll-mt-24 rounded-3xl border border-slate-200 bg-slate-50 p-5 shadow-sm">
              <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="text-xl font-semibold text-slate-900">
                    Liste des missions
                  </h2>
                  <p className="text-sm text-slate-600">
                    Consultez et gérez les missions enregistrées.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onCreateEntity("mission")}
                  className="rounded-xl bg-violet-600 px-4 py-2 text-sm font-semibold text-white hover:bg-violet-700"
                >
                  Créer une mission
                </button>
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
                        <th className="px-4 py-3 font-medium">Mission</th>
                        <th className="px-4 py-3 font-medium">Affectation</th>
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
                            #{mission.id ?? mission._id ?? mission.missionId}
                          </td>
                          <td className="max-w-md px-4 py-4 text-slate-600">
                            <span className="block">État : {mission.etat ?? "-"}</span>
                            <span className="block">Agent : {mission.users?.id ?? "-"}</span>
                            <span className="block">Réservation : {mission.reservation?.id ?? "-"}</span>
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

            <section id="blog" className="mt-10 scroll-mt-24 rounded-3xl border border-slate-200 bg-slate-50 p-5 shadow-sm">
              <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="text-xl font-semibold text-slate-900">Articles du blog</h2>
                  <p className="text-sm text-slate-600">Créez, modifiez et supprimez les articles publiés.</p>
                </div>
                <button
                  type="button"
                  onClick={() => onCreateEntity("blog")}
                  className="rounded-xl bg-violet-600 px-4 py-2 text-sm font-semibold text-white hover:bg-violet-700"
                >
                  Créer un article
                </button>
              </div>
              {blogsError ? (
                <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                  Erreur : {blogsError}
                </div>
              ) : loadingBlogs ? (
                <div className="rounded-2xl border border-slate-200 bg-white p-4 text-sm text-slate-600">
                  Chargement en cours...
                </div>
              ) : blogs.length === 0 ? (
                <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-600">
                  Aucun article disponible pour le moment.
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-slate-200 text-sm">
                    <thead className="bg-slate-100 text-left text-slate-600">
                      <tr>
                        <th className="px-4 py-3 font-medium">Titre</th>
                        <th className="px-4 py-3 font-medium">Contenu</th>
                        <th className="px-4 py-3 font-medium">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 bg-white">
                      {blogs.map((blog) => (
                        <tr key={blog.id}>
                          <td className="whitespace-nowrap px-4 py-4 font-medium text-slate-900">
                            {blog.titre ?? "-"}
                          </td>
                          <td className="max-w-xl px-4 py-4 text-slate-600">
                            <p className="line-clamp-3">{blog.description ?? "-"}</p>
                          </td>
                          <td className="whitespace-nowrap px-4 py-4">
                            <div className="flex gap-2">
                              <button
                                type="button"
                                aria-label={`Modifier ${blog.titre ?? "article"}`}
                                onClick={() => onEditBlog(blog)}
                                className="rounded-lg bg-blue-600 px-3 py-2 font-semibold text-white hover:bg-blue-700"
                              >
                                Modifier
                              </button>
                              <button
                                type="button"
                                aria-label={`Supprimer ${blog.titre ?? "article"}`}
                                onClick={() => onDeleteBlog(blog)}
                                className="rounded-lg bg-red-600 px-3 py-2 font-semibold text-white hover:bg-red-700"
                              >
                                Supprimer
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>

            <section id="reservations" className="mt-10 scroll-mt-24 rounded-3xl border border-slate-200 bg-slate-50 p-5 shadow-sm">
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

            <section id="payments" className="mt-10 scroll-mt-24 rounded-3xl border border-slate-200 bg-slate-50 p-5 shadow-sm">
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

            <section id="reports" className="mt-10 scroll-mt-24 rounded-3xl border border-slate-200 bg-slate-50 p-5 shadow-sm">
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
  );
}
