import MapSection from "../../features/clinic/components/MapSection";

export const roleLabels = {
  admin: "Admin",
  patient: "Patient",
  superviseur: "Superviseur",
  agent: "Agent",
};

export default function DashboardShell({
  role,
  title,
  accent,
  cards,
  currentUser,
  currentUserLoading,
  currentUserError,
  onEditCurrentUser,
  children,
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

        {children}

        <div className="mt-6">
          <MapSection />
        </div>
      </div>
    </div>
  );
}
