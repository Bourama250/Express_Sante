import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../../features/auth/hooks/useAuth";
import { roleHomePath } from "../../features/auth/model/roles";

const Headers = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuth();

  const navItems = [
    { label: "Accueil", path: "/", action: () => navigate("/") },
    {
      label: "Services",
      path: "/services",
      action: () => navigate("/services"),
    },
    { label: "Agences", path: "/agences", action: () => navigate("/agences") },
    { label: "Blog", path: "/blog", action: () => navigate("/blog") },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/85 backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => navigate("/")}
          className="flex items-center gap-3 rounded-full px-2 py-1 text-white transition hover:bg-white/5"
        >
          <img
            src="express-logo.jpg"
            alt="Express Santé logo"
            className="h-10 w-10 rounded-full border border-white/10 bg-white object-cover"
          />
          <span className="text-sm font-bold tracking-wide text-sky-200 sm:text-base">
            Express Santé
          </span>
        </button>

        <div className="hidden items-center gap-2 md:flex">
          {navItems.map((item) => {
            const active = isActive(item.path);

            return (
              <button
                key={item.label}
                type="button"
                onClick={item.action}
                className={`relative rounded-full px-4 py-2 text-sm font-semibold transition-all duration-200 ${
                  active
                    ? "bg-white/12 text-white shadow-[0_0_0_1px_rgba(255,255,255,0.18)]"
                    : "text-slate-300 hover:bg-white/5 hover:text-white"
                }`}
              >
                <span className="relative z-10">{item.label}</span>
                {active && (
                  <span className="absolute inset-x-2 bottom-1 h-0.5 rounded-full bg-sky-300 animate-pulse" />
                )}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            className="rounded-full border border-white/10 bg-white/5 p-2 text-slate-300 transition hover:border-sky-300 hover:text-white"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              className="h-5 w-5"
              aria-hidden="true"
            >
              <path
                d="M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          <button
            type="button"
            onClick={() => navigate(user ? roleHomePath(user.role) : "/login")}
            className="flex items-center gap-2 rounded-full bg-white/10 px-3 py-2 text-sm font-semibold text-white transition hover:bg-sky-400 hover:text-slate-950"
          >
            <img
              src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80"
              alt="Profil"
              className="h-8 w-8 rounded-full object-cover"
            />
            <span className="hidden sm:inline">
              {user ? "Mon espace" : "Connexion"}
            </span>
          </button>
          {user && (
            <button
              type="button"
              onClick={async () => {
                await logout();
                navigate("/", { replace: true });
              }}
              className="rounded-full px-3 py-2 text-sm font-semibold text-slate-300 hover:bg-white/5 hover:text-white"
            >
              Déconnexion
            </button>
          )}
        </div>
      </nav>

      <div className="border-t border-white/10 px-4 py-3 md:hidden">
        <div className="flex flex-wrap gap-2">
          {navItems.map((item) => {
            const active = isActive(item.path);

            return (
              <button
                key={item.label}
                type="button"
                onClick={item.action}
                className={`rounded-full px-3 py-2 text-sm font-semibold transition ${
                  active
                    ? "bg-sky-400 text-slate-950"
                    : "bg-white/5 text-slate-300"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
};

export default Headers;
