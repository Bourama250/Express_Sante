import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../features/auth/hooks/useAuth";
import { roleHomePath } from "../../features/auth/model/roles";
import { useLanguage } from "../i18n/LanguageContext";

const navItems = [
  { label: "Home", target: "/", type: "route" },
  { label: "Services", target: "/services", type: "route" },
  { label: "How it works", target: "how-it-works", type: "section" },
  { label: "About", target: "about", type: "section" },
  { label: "Contact", target: "contact", type: "section" },
];

export default function PublicNavbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuth();
  const { t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.hash]);

  const navigateToSection = (sectionId) => {
    navigate({ pathname: "/", hash: `#${sectionId}` });
  };

  const navigateTo = (item) => {
    if (item.type === "section") {
      navigateToSection(item.target);
      return;
    }
    navigate(item.target);
  };

  const isActive = (item) => {
    if (item.type === "section") {
      return location.pathname === "/" && location.hash === `#${item.target}`;
    }
    return location.pathname === item.target;
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[#DCE8EA] bg-white/95 backdrop-blur-md">
      <nav
        aria-label={t("Main navigation")}
        className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        <button
          type="button"
          onClick={() => navigate("/")}
          className="flex min-h-11 items-center gap-3 rounded-lg px-1 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F8C] focus-visible:ring-offset-2"
        >
          <img
            src="/express-logo.jpg"
            alt=""
            className="h-10 w-10 rounded-full border border-[#DCE8EA] bg-white object-cover"
          />
          <span className="text-[15px] font-bold text-[#183238] sm:text-base">
            Express Santé
          </span>
        </button>

        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => {
            const active = isActive(item);
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => navigateTo(item)}
                className={`relative min-h-11 rounded-lg px-3 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F8C] focus-visible:ring-offset-2 ${
                  active
                    ? "text-[#075E68]"
                    : "text-[#64777C] hover:text-[#183238]"
                }`}
              >
                {t(item.label)}
                {active && (
                  <span className="absolute bottom-1 left-3 right-3 h-0.5 rounded-full bg-[#087F8C]" />
                )}
              </button>
            );
          })}
        </div>

        <div className="hidden items-center gap-2 lg:flex">
          {user && (
            <button
              type="button"
              onClick={async () => {
                await logout();
                navigate("/", { replace: true });
              }}
              className="min-h-11 rounded-lg px-3 text-sm font-semibold text-[#64777C] transition-colors hover:bg-[#F6F9FA] hover:text-[#183238] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F8C] focus-visible:ring-offset-2"
            >
              {t("Logout")}
            </button>
          )}
          <button
            type="button"
            onClick={() => navigate(user ? roleHomePath(user.role) : "/login")}
            className="min-h-11 rounded-lg border border-[#DCE8EA] px-4 text-sm font-semibold text-[#183238] transition-colors hover:border-[#087F8C] hover:bg-[#F6F9FA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F8C] focus-visible:ring-offset-2"
          >
            {t(user ? "My account" : "Login")}
          </button>
          <button
            type="button"
            onClick={() => navigate("/reserver")}
            className="min-h-11 rounded-lg bg-[#087F8C] px-4 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#075E68] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F8C] focus-visible:ring-offset-2"
          >
            {t("Book a Service")}
          </button>
        </div>

        <button
          type="button"
          aria-label={
            t(menuOpen ? "Close navigation menu" : "Open navigation menu")
          }
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
          className="flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-lg border border-[#DCE8EA] text-[#183238] lg:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F8C] focus-visible:ring-offset-2"
        >
          <span
            className={`h-0.5 w-5 rounded-full bg-current transition-transform ${
              menuOpen ? "translate-y-[4px] rotate-45" : ""
            }`}
          />
          <span
            className={`h-0.5 w-5 rounded-full bg-current transition-opacity ${
              menuOpen ? "opacity-0" : "opacity-100"
            }`}
          />
          <span
            className={`h-0.5 w-5 rounded-full bg-current transition-transform ${
              menuOpen ? "-translate-y-[4px] -rotate-45" : ""
            }`}
          />
        </button>
      </nav>

      {menuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-[#DCE8EA] bg-white px-4 py-4 lg:hidden"
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-1">
            {navItems.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => navigateTo(item)}
                className={`min-h-12 rounded-lg px-3 text-left text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F8C] ${
                  isActive(item)
                    ? "bg-[#EAF4F8] text-[#075E68]"
                    : "text-[#64777C] hover:bg-[#F6F9FA] hover:text-[#183238]"
                }`}
              >
                {t(item.label)}
              </button>
            ))}

            <div className="mt-3 grid grid-cols-2 gap-2 border-t border-[#DCE8EA] pt-4">
              <button
                type="button"
                onClick={() =>
                  navigate(user ? roleHomePath(user.role) : "/login")
                }
                className="min-h-12 rounded-lg border border-[#DCE8EA] px-3 text-sm font-semibold text-[#183238] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F8C]"
              >
                {t(user ? "My account" : "Login")}
              </button>
              <button
                type="button"
                onClick={() => navigate("/reserver")}
                className="min-h-12 rounded-lg bg-[#087F8C] px-3 text-sm font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F8C]"
              >
                {t("Book a Service")}
              </button>
            </div>

            {user && (
              <button
                type="button"
                onClick={async () => {
                  await logout();
                  navigate("/", { replace: true });
                }}
                className="mt-1 min-h-12 rounded-lg px-3 text-left text-sm font-semibold text-[#64777C] hover:bg-[#F6F9FA]"
              >
                {t("Logout")}
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
