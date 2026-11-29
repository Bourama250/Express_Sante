import React, { useEffect, useState } from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";
import { apiClient } from "../utils/api";

const roleOptions = [
  { value: "patient", label: "Patient" },
  { value: "agent", label: "Agent de santé" },
  { value: "superviseur", label: "Superviseur" },
  { value: "admin", label: "Admin" },
];

const Ajoutpatient = ({ compact = false, onUserResolved = null }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, loginFromResponse } = useAuth();
  const [searchParams] = useSearchParams();
  const userId = searchParams.get("userId");
  const isEditing = Boolean(userId);

  const [newUser, setNewUser] = useState({
    prenom: "",
    nom: "",
    age: "",
    email: "",
    adresse: "",
    telephone: "",
    sexe: "",
    role: "patient",
    domicile: "",
    position: "",
    password: "",
  });
  const [formError, setFormError] = useState("");

  useEffect(() => {
    if (!isEditing) {
      return;
    }

    const loadUserProfile = async () => {
      try {
        const response = await apiClient.get(
          `http://localhost:8081/express/user/${encodeURIComponent(userId)}`,
        );

        if (response.data) {
          setNewUser((prevUser) => ({
            ...prevUser,
            ...response.data,
          }));
        }
      } catch (error) {
        console.error(
          "Erreur lors du chargement du profil utilisateur :",
          error,
        );
      }
    };

    loadUserProfile();
  }, [isEditing, userId]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setNewUser((prevUser) => ({
      ...prevUser,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError("");

    try {
      const payload = { ...newUser };
      if (!payload.password) delete payload.password;

      const response = isEditing
        ? await apiClient.patch(
            `http://localhost:8081/express/user/${encodeURIComponent(userId)}`,
            payload,
          )
        : user?.role?.toLowerCase() === "admin"
          ? await apiClient.post("http://localhost:8081/express/user", payload)
          : await apiClient.post("/auth/register", payload);

      if (response.status === 200 || response.status === 201) {
        if (!isEditing && user?.role?.toLowerCase() !== "admin") {
          loginFromResponse(response.data);
        }
        const resolvedUserId =
          response.data?.id ?? response.data?.userId ?? response.data?.user?.id;

        if (typeof onUserResolved === "function" && resolvedUserId != null) {
          onUserResolved(resolvedUserId);
        }

        console.log(isEditing ? "User updated:" : "User created:", newUser);

        if (!compact && typeof onUserResolved !== "function") {
          navigate(
            location.state?.from ??
              (user?.role?.toLowerCase() === "admin" ? "/admin" : "/patient"),
            { replace: true },
          );
        }
      }
    } catch (error) {
      console.log("Le Message d'erreur est :", error);
      setFormError(
        error.response?.data?.message ||
          error.response?.data?.detail ||
          "Impossible d’enregistrer l’utilisateur.",
      );
    }
  };

  return (
    <div
      className={
        compact
          ? "w-full"
          : "min-h-screen bg-slate-100 px-4 py-8 text-slate-900 sm:px-6 lg:px-8"
      }
    >
      <div
        className={
          compact
            ? "mx-auto w-full rounded-[24px] border border-slate-200 bg-white p-4 shadow-sm sm:p-5"
            : "mx-auto max-w-4xl rounded-[28px] border border-slate-200 bg-white/90 p-5 shadow-[0_20px_60px_-30px_rgba(15,23,42,0.35)] backdrop-blur sm:p-8"
        }
      >
        <div className={compact ? "mb-5" : "mb-8"}>
          <span className="mb-3 inline-flex rounded-full bg-cyan-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-cyan-700">
            Utilisateur
          </span>
          <h2
            className={
              compact
                ? "text-2xl font-bold text-slate-900"
                : "text-3xl font-bold text-slate-900 sm:text-4xl"
            }
          >
            {isEditing ? "Modifier mon profil" : "Créer un utilisateur"}
          </h2>
          <p
            className={
              compact
                ? "mt-2 text-sm text-slate-600"
                : "mt-2 text-sm text-slate-600 sm:text-base"
            }
          >
            Remplissez les informations de l’utilisateur pour l’ajouter au
            système.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="grid gap-4 md:grid-cols-2">
          {formError && (
            <p role="alert" className="md:col-span-2 text-sm text-red-700">
              {formError}
            </p>
          )}
          <label className="block text-sm font-medium text-slate-700">
            Prénom
            <input
              type="text"
              name="prenom"
              value={newUser.prenom}
              onChange={handleChange}
              placeholder="Firstname"
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-100"
            />
          </label>

          {!isEditing && (
            <label className="block text-sm font-medium text-slate-700">
              Mot de passe (10 caractères minimum)
              <input
                required
                minLength={10}
                type="password"
                name="password"
                autoComplete="new-password"
                value={newUser.password}
                onChange={handleChange}
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3"
              />
            </label>
          )}

          <label className="block text-sm font-medium text-slate-700">
            Nom
            <input
              type="text"
              name="nom"
              value={newUser.nom}
              onChange={handleChange}
              placeholder="Lastname"
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-100"
            />
          </label>

          <label className="block text-sm font-medium text-slate-700">
            Email
            <input
              type="email"
              name="email"
              value={newUser.email}
              onChange={handleChange}
              placeholder="Email"
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-100"
            />
          </label>

          {user?.role?.toLowerCase() === "admin" && (
          <label className="block text-sm font-medium text-slate-700">
            Rôle
            <select
              name="role"
              value={newUser.role}
              onChange={handleChange}
              aria-label="Rôle"
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-100"
            >
              {roleOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
          )}

          <label className="block text-sm font-medium text-slate-700">
            Age
            <input
              type="number"
              name="age"
              value={newUser.age}
              onChange={handleChange}
              placeholder="Age"
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-100"
            />
          </label>

          <label className="block text-sm font-medium text-slate-700">
            Téléphone
            <input
              type="tel"
              name="telephone"
              value={newUser.telephone}
              onChange={handleChange}
              placeholder="Telephone"
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-100"
            />
          </label>

          <label className="block text-sm font-medium text-slate-700 md:col-span-2">
            Adresse
            <input
              type="text"
              name="adresse"
              value={newUser.adresse}
              onChange={handleChange}
              placeholder="Address"
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-100"
            />
          </label>

          <label className="block text-sm font-medium text-slate-700">
            Sexe
            <select
              name="sexe"
              value={newUser.sexe}
              onChange={handleChange}
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-100"
            >
              <option value="">Select sexe</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
            </select>
          </label>

          <label className="block text-sm font-medium text-slate-700">
            Domicile
            <input
              type="text"
              name="domicile"
              value={newUser.domicile}
              onChange={handleChange}
              placeholder="Domicile"
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-100"
            />
          </label>

          <label className="block text-sm font-medium text-slate-700">
            Position
            <input
              type="text"
              name="position"
              value={newUser.position}
              onChange={handleChange}
              placeholder="Position"
              className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-100"
            />
          </label>

          <button
            type="submit"
            className="md:col-span-2 mt-2 w-full rounded-2xl bg-cyan-500 px-4 py-3 text-sm font-semibold text-slate-900 transition hover:bg-cyan-400"
          >
            {isEditing
              ? "Enregistrer les modifications"
              : "Créer le compte"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Ajoutpatient;
