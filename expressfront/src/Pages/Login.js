import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../api/authApi";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const handleGoogleLogin = () => {
    window.location.href = "http://localhost:8081/oauth2/authorization/google";
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const data = await login(email, password);

      sessionStorage.setItem("token", data.token);
      sessionStorage.setItem("loggedInEmail", data.email);
      sessionStorage.setItem("role", data.role);

      console.log(data);
      if (data.role === "admin") {
        navigate("/admin");
      } else if (data.role === "agent") {
        navigate("/agentsante");
      } else if (data.role === "superviseur") {
        navigate("/sup");
      } else if (data.role === "patient") {
        navigate("/patient");
      }
    } catch (err) {
      setError("Email ou mot de passe incorrect.");
      console.error(err);
    }
  };

  return (
    <div className="min-h-screen bg-[linear-gradient(135deg,_#eff6ff_0%,_#e0f2fe_45%,_#f8fafc_100%)] px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-6xl overflow-hidden rounded-[2rem] bg-white shadow-[0_24px_60px_rgba(15,23,42,0.12)] lg:grid-cols-[1fr_1fr]">
        <div className="flex flex-col justify-between bg-slate-950 p-8 text-white sm:p-10">
          <div>
            <div className="inline-flex items-center gap-3 rounded-full bg-white/10 px-3 py-2 text-sm font-semibold text-sky-200">
              <span className="text-lg">🏥</span>
              Express Santé
            </div>

            <h1 className="mt-8 text-3xl font-black leading-tight sm:text-4xl">
              Bienvenue dans votre espace sécurisé
            </h1>
            <p className="mt-4 max-w-md text-base leading-7 text-slate-300">
              Connectez-vous pour accéder à votre portail, gérer vos services et
              retrouver l’accompagnement adapté à vos besoins.
            </p>
          </div>

          <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-slate-200">
            <p className="font-semibold text-white">Accès rapide</p>
            <p className="mt-2 leading-6">
              Utilisez vos identifiants pour accéder au tableau de bord adapté à
              votre rôle.
            </p>
          </div>
        </div>

        <div className="flex items-center justify-center p-6 sm:p-10">
          <div className="w-full max-w-md">
            <div className="mb-6 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-100 text-2xl">
                🔐
              </div>
              <h2 className="mt-4 text-2xl font-black text-slate-900">
                Connexion
              </h2>
              <p className="mt-2 text-sm text-slate-500">
                Connectez-vous à votre compte pour continuer
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Adresse email
                </label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="block w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-200"
                  placeholder="nom@exemple.com"
                />
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label
                    htmlFor="password"
                    className="block text-sm font-semibold text-slate-700"
                  >
                    Mot de passe
                  </label>
                  <a
                    href="#"
                    className="text-sm font-semibold text-sky-600 hover:text-sky-700"
                  >
                    Mot de passe oublié ?
                  </a>
                </div>
                <input
                  id="password"
                  type="password"
                  name="password"
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="block w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-200"
                  placeholder="••••••••"
                />
              </div>
              {error && (
                <p className="rounded-lg bg-red-100 p-3 text-sm text-red-700">
                  {error}
                </p>
              )}
              <button
                type="submit"
                className="flex w-full items-center justify-center rounded-xl bg-sky-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-sky-700"
              >
                Se connecter
              </button>
              <div className="my-5 flex items-center gap-3">
                <div className="h-px flex-1 bg-slate-200"></div>
                <span className="text-sm text-slate-400">OU</span>
                <div className="h-px flex-1 bg-slate-200"></div>
              </div>

              <button
                type="button"
                onClick={handleGoogleLogin}
                className="flex w-full items-center justify-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-700 transition hover:bg-slate-50"
              >
                <span className="text-lg">🌐</span>
                Continuer avec Google
              </button>
            </form>

            <p className="mt-6 text-center text-sm text-slate-500">
              Vous n’avez pas encore de compte ?
              <a
                href="#"
                className="ml-1 font-semibold text-sky-600 hover:text-sky-700"
              >
                Commencer gratuitement
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
