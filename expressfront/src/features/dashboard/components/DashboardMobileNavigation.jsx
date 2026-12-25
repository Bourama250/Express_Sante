import DashboardSidebar from "./DashboardSidebar";

export default function DashboardMobileNavigation({
  open,
  onClose,
  role,
  currentUser,
  onLogout,
}) {
  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Navigation du tableau de bord"
      className="fixed inset-0 z-50 lg:hidden"
    >
      <button
        type="button"
        aria-label="Fermer le menu"
        onClick={onClose}
        className="absolute inset-0 bg-[#183238]/60"
      />
      <div className="relative h-full w-[280px] shadow-2xl">
        <DashboardSidebar
          role={role}
          currentUser={currentUser}
          mobile
          onClose={onClose}
          onLogout={onLogout}
        />
      </div>
    </div>
  );
}
