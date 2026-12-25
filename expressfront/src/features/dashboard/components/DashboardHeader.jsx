function getDisplayName(currentUser) {
  const name = [
    currentUser?.prenom ?? currentUser?.firstName,
    currentUser?.nom ?? currentUser?.lastName,
  ]
    .filter(Boolean)
    .join(" ");
  return name || "Utilisateur";
}

export default function DashboardHeader({
  title,
  currentUser,
  onOpenMenu,
}) {
  return (
    <header className="sticky top-0 z-30 border-b border-[#DCE8EA] bg-white/95 backdrop-blur-md">
      <div className="flex h-[76px] items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenMenu}
            aria-label="Ouvrir le menu"
            className="flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-lg border border-[#DCE8EA] text-[#183238] lg:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F8C]"
          >
            <span className="h-0.5 w-5 rounded-full bg-current" />
            <span className="h-0.5 w-5 rounded-full bg-current" />
            <span className="h-0.5 w-5 rounded-full bg-current" />
          </button>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#64777C]">
              Tableau de bord
            </p>
            <p className="max-w-[220px] truncate text-sm font-bold text-[#183238] sm:max-w-none">
              {title}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="hidden text-right sm:block">
            <p className="text-sm font-semibold text-[#183238]">
              {getDisplayName(currentUser)}
            </p>
            <p className="text-xs text-[#64777C]">{currentUser?.email ?? ""}</p>
          </div>
          <span
            aria-hidden="true"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#EAF4F8] text-sm font-bold text-[#075E68]"
          >
            {getDisplayName(currentUser).slice(0, 1).toUpperCase()}
          </span>
        </div>
      </div>
    </header>
  );
}
