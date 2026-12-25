import { Link, useLocation } from "react-router-dom";
import {
  dashboardNavigationByRole,
  roleLabels,
} from "../dashboardConfig";

function getDisplayName(currentUser) {
  const name = [
    currentUser?.prenom ?? currentUser?.firstName,
    currentUser?.nom ?? currentUser?.lastName,
  ]
    .filter(Boolean)
    .join(" ");
  return name || "Utilisateur";
}

function getInitials(currentUser) {
  return getDisplayName(currentUser)
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export default function DashboardSidebar({
  role,
  currentUser,
  mobile = false,
  onClose,
  onLogout,
}) {
  const location = useLocation();
  const navigation = dashboardNavigationByRole[role] ?? [];
  const activeTarget =
    location.hash.replace("#", "") || "overview";

  return (
    <aside
      className={
        mobile
          ? "flex h-full w-[280px] flex-col bg-[#183238] text-white"
          : "fixed inset-y-0 left-0 hidden w-[280px] flex-col bg-[#183238] text-white lg:flex"
      }
    >
      <div className="flex h-[76px] items-center justify-between border-b border-white/10 px-5">
        <Link
          to="/"
          className="flex items-center gap-3 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BDEFE3]"
        >
          <img
            src="/express-logo.jpg"
            alt=""
            className="h-10 w-10 rounded-full border border-white/20 object-cover"
          />
          <span className="text-base font-bold">Express Santé</span>
        </Link>
        {mobile && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer le menu"
            className="flex h-11 w-11 items-center justify-center rounded-lg text-2xl text-white/80 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BDEFE3]"
          >
            ×
          </button>
        )}
      </div>

      <nav aria-label="Navigation du tableau de bord" className="flex-1 px-4 py-5">
        <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-[0.18em] text-white/50">
          {roleLabels[role] ?? "Tableau de bord"}
        </p>
        <div className="space-y-1">
          {navigation.map((item) => {
            const active = activeTarget === item.target;
            return (
              <Link
                key={item.target}
                to={{ pathname: location.pathname, hash: `#${item.target}` }}
                onClick={onClose}
                aria-current={active ? "page" : undefined}
                className={`flex min-h-11 items-center rounded-xl px-3 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BDEFE3] ${
                  active
                    ? "bg-[#087F8C] text-white"
                    : "text-white/75 hover:bg-white/10 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      </nav>

      <div className="border-t border-white/10 p-4">
        <div className="mb-3 flex items-center gap-3 rounded-xl bg-white/10 p-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#BDEFE3] text-sm font-bold text-[#075E68]">
            {getInitials(currentUser)}
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">
              {getDisplayName(currentUser)}
            </p>
            <p className="truncate text-xs text-white/60">
              {currentUser?.email ?? ""}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onLogout}
          className="min-h-11 w-full rounded-xl px-3 text-left text-sm font-semibold text-white/75 hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#BDEFE3]"
        >
          Se déconnecter
        </button>
      </div>
    </aside>
  );
}
