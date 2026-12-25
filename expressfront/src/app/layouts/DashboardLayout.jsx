import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import MapSection from "../../features/clinic/components/MapSection";
import { useAuth } from "../../features/auth/hooks/useAuth";
import DashboardHeader from "../../features/dashboard/components/DashboardHeader";
import DashboardMobileNavigation from "../../features/dashboard/components/DashboardMobileNavigation";
import DashboardSidebar from "../../features/dashboard/components/DashboardSidebar";
import EmptyState from "../../features/dashboard/components/EmptyState";
import ErrorState from "../../features/dashboard/components/ErrorState";
import LoadingState from "../../features/dashboard/components/LoadingState";
import PageHeader from "../../features/dashboard/components/PageHeader";
import StatCard from "../../features/dashboard/components/StatCard";
import {
  roleDescriptions,
  roleLabels,
} from "../../features/dashboard/dashboardConfig";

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
  const navigate = useNavigate();
  const location = useLocation();
  const { logout } = useAuth();
  const [mobileNavigationOpen, setMobileNavigationOpen] = useState(false);

  useEffect(() => {
    setMobileNavigationOpen(false);
  }, [location.pathname, location.hash]);

  const handleLogout = async () => {
    await logout();
    navigate("/", { replace: true });
  };

  return (
    <div className="min-h-screen bg-[#F6F9FA] text-[#183238]">
      <DashboardSidebar
        role={role}
        currentUser={currentUser}
        onLogout={handleLogout}
      />
      <DashboardMobileNavigation
        open={mobileNavigationOpen}
        onClose={() => setMobileNavigationOpen(false)}
        role={role}
        currentUser={currentUser}
        onLogout={handleLogout}
      />

      <div className="lg:pl-[280px]">
        <DashboardHeader
          title={title}
          currentUser={currentUser}
          onOpenMenu={() => setMobileNavigationOpen(true)}
        />

        <main
          id="main-content"
          className="mx-auto max-w-[1500px] px-4 py-6 sm:px-6 sm:py-8 lg:px-8"
        >
          <div id="overview" className="scroll-mt-24">
            <PageHeader
              title={title}
              description={roleDescriptions[role]}
            />
            <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {cards.map((card) => (
                <StatCard key={card.title} {...card} accent={accent} />
              ))}
            </div>
          </div>

          <section
            id="profile"
            className="mt-8 scroll-mt-24 rounded-2xl border border-[#DCE8EA] bg-white p-5 shadow-[0_8px_24px_-18px_rgba(24,50,56,0.45)] sm:p-6"
          >
            <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-xl font-semibold text-[#183238]">
                  Mes informations
                </h2>
                <p className="mt-1 text-sm text-[#64777C]">
                  Consultez et modifiez votre profil personnel.
                </p>
              </div>
              {currentUser && (
                <button
                  type="button"
                  onClick={() => onEditCurrentUser(currentUser)}
                  className="min-h-11 rounded-xl bg-[#087F8C] px-4 text-sm font-semibold text-white hover:bg-[#075E68] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F8C] focus-visible:ring-offset-2"
                >
                  Modifier mon profil
                </button>
              )}
            </div>

            {currentUserLoading ? (
              <LoadingState label="Chargement de votre profil..." />
            ) : currentUserError ? (
              <ErrorState
                title="Impossible de charger votre profil."
                description={currentUserError}
              />
            ) : currentUser ? (
              <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
                {[
                  ["Prénom", currentUser.prenom ?? currentUser.firstName],
                  ["Nom", currentUser.nom ?? currentUser.lastName],
                  ["Email", currentUser.email],
                  ["Rôle", roleLabels[currentUser.role] ?? currentUser.role],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="rounded-xl border border-[#DCE8EA] bg-[#F6F9FA] p-4"
                  >
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#64777C]">
                      {label}
                    </p>
                    <p className="mt-2 text-sm font-semibold text-[#183238]">
                      {value || "-"}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <EmptyState
                title="Profil introuvable"
                description="Aucune information de profil n’est disponible pour ce compte."
              />
            )}
          </section>

          {children}

          <div className="mt-8">
            <MapSection />
          </div>
        </main>
      </div>
    </div>
  );
}
