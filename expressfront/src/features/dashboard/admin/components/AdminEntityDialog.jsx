import { useState } from "react";
import { createAdminUser, updateUser } from "../../../users/api/usersApi";
import { createService, updateService } from "../../../services/api/servicesApi";
import { createBlogPost, updateBlogPost } from "../../../content/api/contentApi";
import { createMission, updateMission } from "../api/adminApi";

const definitions = {
  user: {
    title: "utilisateur",
    fields: [
      { name: "prenom", label: "Prénom" },
      { name: "nom", label: "Nom", required: true },
      { name: "email", label: "Adresse e-mail", required: true, type: "email" },
      {
        name: "role",
        label: "Rôle",
        required: true,
        options: [
          ["PATIENT", "Patient"],
          ["AGENT", "Agent"],
          ["SUPERVISEUR", "Superviseur"],
          ["ADMIN", "Administrateur"],
        ],
      },
      { name: "age", label: "Âge", type: "number" },
      { name: "telephone", label: "Téléphone" },
      { name: "sexe", label: "Sexe" },
      { name: "domicile", label: "Domicile" },
      { name: "position", label: "Position" },
      {
        name: "password",
        label: "Mot de passe (10 caractères minimum)",
        type: "password",
        requiredOnCreate: true,
        minLength: 10,
      },
    ],
  },
  service: {
    title: "service",
    fields: [
      { name: "nom", label: "Nom du service", required: true },
      { name: "prix", label: "Prix", type: "number", required: true, min: 0 },
      { name: "description", label: "Description", multiline: true },
      { name: "url_img", label: "URL de l’image" },
    ],
  },
  mission: {
    title: "mission",
    fields: [
      { name: "etat", label: "État", required: true },
      { name: "agentId", label: "ID de l’agent assigné", type: "number" },
      {
        name: "reservationId",
        label: "ID de la réservation",
        type: "number",
        requiredOnCreate: true,
      },
    ],
  },
  blog: {
    title: "article",
    fields: [
      { name: "titre", label: "Titre", required: true },
      {
        name: "description",
        label: "Contenu",
        multiline: true,
        required: true,
      },
    ],
  },
};

function getInitialValues(type, item) {
  if (!item) return {};
  if (type === "mission") {
    return {
      etat: item.etat ?? "",
      agentId: item.users?.id ?? "",
      reservationId: item.reservation?.id ?? "",
    };
  }
  return { ...item, password: "" };
}

export default function AdminEntityDialog({ type, item, onClose, onSaved }) {
  const definition = definitions[type];
  const isEditing = Boolean(item);
  const [values, setValues] = useState(() => getInitialValues(type, item));
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const updateField = (event) => {
    setValues((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  };

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    setSaving(true);

    const payload = {};
    for (const field of definition.fields) {
      const value = values[field.name];
      if (value === undefined || value === "") continue;
      payload[field.name] = field.type === "number" ? Number(value) : value;
    }
    if (type === "user" && isEditing && !payload.password) {
      delete payload.password;
    }

    try {
      const entityId = item?.id ?? item?._id ?? item?.[`${type}Id`];
      const saveByType = {
        user: () =>
          isEditing ? updateUser(entityId, payload) : createAdminUser(payload),
        service: () =>
          isEditing ? updateService(entityId, payload) : createService(payload),
        mission: () =>
          isEditing ? updateMission(entityId, payload) : createMission(payload),
        blog: () =>
          isEditing
            ? updateBlogPost(entityId, payload)
            : createBlogPost(payload),
      };
      const response = await saveByType[type]();
      onSaved(response.data, isEditing);
      onClose();
    } catch (requestError) {
      setError(
        requestError.response?.data?.message ||
          requestError.response?.data?.detail ||
          `Impossible d’enregistrer ${definition.title}. Vérifiez les références saisies.`,
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-slate-950/60 p-4"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="admin-entity-title"
        className="my-auto max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl sm:p-8"
      >
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-700">
              Administration
            </p>
            <h2
              id="admin-entity-title"
              className="mt-2 text-2xl font-bold text-slate-900"
            >
              {isEditing ? "Modifier" : "Créer"} {definition.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer"
            className="rounded-full px-3 py-1 text-xl text-slate-500 hover:bg-slate-100"
          >
            ×
          </button>
        </div>

        <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
          {definition.fields.map((field) => {
            const required =
              field.required || (!isEditing && field.requiredOnCreate);
            const commonProps = {
              id: field.name,
              name: field.name,
              value: values[field.name] ?? "",
              onChange: updateField,
              required,
              min: field.min,
              minLength: field.minLength,
              className:
                "mt-2 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-slate-900 outline-none focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100",
            };

            return (
              <label
                key={field.name}
                htmlFor={field.name}
                className={`block text-sm font-medium text-slate-700 ${
                  field.multiline ? "sm:col-span-2" : ""
                }`}
              >
                {field.label}
                {field.options ? (
                  <select {...commonProps}>
                    <option value="">Sélectionner…</option>
                    {field.options.map(([value, label]) => (
                      <option key={value} value={value}>
                        {label}
                      </option>
                    ))}
                  </select>
                ) : field.multiline ? (
                  <textarea {...commonProps} rows={5} />
                ) : (
                  <input
                    {...commonProps}
                    type={field.type ?? "text"}
                    step={
                      field.type === "number" && field.name === "prix"
                        ? "0.01"
                        : undefined
                    }
                    autoComplete={
                      field.name === "password" ? "new-password" : undefined
                    }
                  />
                )}
              </label>
            );
          })}

          {error && (
            <p
              role="alert"
              className="sm:col-span-2 rounded-xl bg-red-50 p-3 text-sm text-red-700"
            >
              {error}
            </p>
          )}
          <div className="mt-2 flex justify-end gap-3 sm:col-span-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-300 px-4 py-2.5 font-semibold text-slate-700 hover:bg-slate-50"
            >
              Annuler
            </button>
            <button
              type="submit"
              disabled={saving}
              className="rounded-xl bg-cyan-600 px-5 py-2.5 font-semibold text-white hover:bg-cyan-700 disabled:opacity-60"
            >
              {saving ? "Enregistrement…" : "Enregistrer"}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
