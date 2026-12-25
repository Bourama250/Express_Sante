import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { login } from "../api/authApi";
import { normalizeRole, roleHomePath } from "../model/roles";
import { useLanguage } from "../../../shared/i18n/LanguageContext";

export default function Login() {
  const { loginFromResponse } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const { data } = await login({ email, password });
      const normalizedRole = normalizeRole(data?.user?.role);
      if (!normalizedRole) {
        setError(
          "Le rôle de ce compte n’est pas reconnu. Contactez un administrateur.",
        );
        return;
      }
      loginFromResponse(data);
      navigate(location.state?.from ?? roleHomePath(normalizedRole), {
        replace: true,
      });
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ||
          "Connexion impossible. Vérifiez votre adresse e-mail et votre mot de passe.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  const startRegistration = () => navigate("/add", { state: location.state });

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#EAF4F8] px-4 py-8 sm:px-6 lg:py-12">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-[1.75rem] bg-white shadow-[0_24px_70px_rgba(7,94,104,0.14)] lg:min-h-[620px] lg:grid-cols-2">
        <section
          aria-label="Express Santé"
          className="relative flex min-h-[230px] flex-col justify-end overflow-hidden bg-[#075E68] p-6 text-white sm:min-h-[280px] sm:p-8 lg:min-h-full lg:p-10"
        >
          <img
            src="/domicile2.png"
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#12343A]/95 via-[#12343A]/45 to-[#12343A]/10" />
          <div className="relative">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#BDEFE3]">
              Express Santé
            </p>
            <h2 className="mt-3 max-w-md text-3xl font-black leading-tight sm:text-4xl">
              {t("Healthcare, Wherever You Need It.")}
            </h2>
            <p className="mt-3 max-w-md text-sm leading-6 text-white/85 sm:text-base">
              {t(
                "Sign in to manage your account and continue to your Express Santé space.",
              )}
            </p>
          </div>
        </section>

        <div className="flex items-center justify-center px-6 py-9 sm:px-10 sm:py-12">
          <form onSubmit={submit} className="w-full max-w-md space-y-6">
            <div className="mb-8 flex items-center gap-3">
              <img
                src="/express-logo.jpg"
                alt=""
                className="h-11 w-11 rounded-full border border-[#DCE8EA] object-cover"
              />
              <span className="text-base font-bold text-[#183238]">
                Express Santé
              </span>
            </div>

            <div>
              <h1 className="text-3xl font-black tracking-tight text-[#183238] sm:text-4xl">
                {t("Connexion")}
              </h1>
              <p className="mt-2 text-sm leading-6 text-[#64777C]">
                {t("Connectez-vous à votre espace Express Santé.")}
              </p>
            </div>

            <label className="block text-sm font-semibold text-[#183238]">
              {t("Adresse e-mail")}
              <input
                required
                type="email"
                autoComplete="username"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="mt-2 min-h-12 w-full rounded-xl border border-[#C7D7DA] bg-white px-4 py-3 text-[#183238] outline-none transition placeholder:text-[#64777C] focus:border-[#087F8C] focus:ring-2 focus:ring-[#087F8C]/20"
              />
            </label>

            <div>
              <label
                htmlFor="login-password"
                className="block text-sm font-semibold text-[#183238]"
              >
                {t("Mot de passe")}
              </label>
              <div className="relative">
                <input
                  id="login-password"
                  required
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  className="mt-2 min-h-12 w-full rounded-xl border border-[#C7D7DA] bg-white px-4 py-3 pr-24 text-[#183238] outline-none transition focus:border-[#087F8C] focus:ring-2 focus:ring-[#087F8C]/20"
                />
                <button
                  type="button"
                  aria-pressed={showPassword}
                  onClick={() => setShowPassword((isVisible) => !isVisible)}
                  className="absolute right-2 top-[calc(50%+4px)] min-h-10 rounded-lg px-2 text-sm font-bold text-[#075E68] hover:bg-[#EAF4F8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F8C]"
                >
                  {t(showPassword ? "Masquer" : "Afficher")}
                </button>
              </div>
            </div>

            {error && (
              <p
                role="alert"
                className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
              >
                {t(error)}
              </p>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="min-h-12 w-full rounded-xl bg-[#087F8C] px-4 py-3 font-bold text-white transition-colors hover:bg-[#075E68] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F8C] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {t(submitting ? "Connexion..." : "Se connecter")}
            </button>

            <p className="text-center text-sm text-[#64777C]">
              {t("Pas encore de compte ?")}{" "}
              <button
                type="button"
                className="rounded font-bold text-[#075E68] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087F8C] focus-visible:ring-offset-2"
                onClick={startRegistration}
              >
                {t("S’inscrire")}
              </button>
            </p>
          </form>
        </div>
      </div>
    </main>
  );
}
