import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { login } from "../api/authApi";
import { roleHomePath } from "../model/roles";

export default function Login() {
  const { loginFromResponse } = useAuth();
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
      loginFromResponse(data);
      navigate(location.state?.from ?? roleHomePath(data.user?.role), {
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
    <main className="flex min-h-screen items-center justify-center bg-slate-100 px-4 py-10">
      <form
        onSubmit={submit}
        className="w-full max-w-md space-y-5 rounded-3xl bg-white p-8 shadow-xl"
      >
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Connexion</h1>
          <p className="mt-2 text-sm text-slate-600">
            Connectez-vous à votre espace Express Santé.
          </p>
        </div>
        <label className="block text-sm font-medium text-slate-700">
          Adresse e-mail
          <input
            required
            type="email"
            autoComplete="username"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3"
          />
        </label>
        <label className="block text-sm font-medium text-slate-700">
          Mot de passe
          <div className="relative">
            <input
              required
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 pr-20"
            />
            <button
              type="button"
              aria-pressed={showPassword}
              onClick={() => setShowPassword((isVisible) => !isVisible)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-sm font-semibold text-cyan-700"
            >
              {showPassword ? "Masquer" : "Afficher"}
            </button>
          </div>
        </label>
        {error && (
          <p role="alert" className="text-sm text-red-700">
            {error}
          </p>
        )}
        <button
          type="submit"
          disabled={submitting}
          className="w-full rounded-xl bg-cyan-600 px-4 py-3 font-semibold text-white disabled:opacity-60"
        >
          {submitting ? "Connexion..." : "Se connecter"}
        </button>
        <p className="text-center text-sm text-slate-600">
          Pas encore de compte ?{" "}
          <button
            type="button"
            className="font-semibold text-cyan-700"
            onClick={startRegistration}
          >
            S’inscrire
          </button>
        </p>
      </form>
    </main>
  );
}
