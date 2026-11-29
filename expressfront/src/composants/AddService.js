import React, { useState } from "react";
import { apiClient } from "../utils/api";

const AddService = () => {
  const [service, setService] = useState({
    nom: "",
    prix: "",
    description: "",
    url_img: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setService((prevService) => ({
      ...prevService,
      [name]: value,
    }));
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];

    if (!file) {
      return;
    }

    const imageUrl = URL.createObjectURL(file);

    setService((prevService) => ({
      ...prevService,
      url_img: imageUrl,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await apiClient.post(
        "http://localhost:8081/express/service",
        service,
      );

      if (response.status === 201) {
        console.log("Service created:", service);
      }
    } catch (error) {
      console.error("Error creating service:", error);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-8 text-slate-900 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl rounded-[28px] border border-slate-200 bg-white/90 p-5 shadow-[0_20px_60px_-30px_rgba(15,23,42,0.35)] backdrop-blur sm:p-8">
        <div className="mb-8">
          <span className="mb-3 inline-flex rounded-full bg-cyan-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-cyan-700">
            Gestion
          </span>
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
            Ajouter un service
          </h2>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            Créez rapidement un nouveau service avec une image et une
            description claire.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]"
        >
          <div className="space-y-4 rounded-3xl bg-slate-50 p-4 sm:p-5">
            <label className="block text-sm font-medium text-slate-700">
              Nom du service
              <input
                type="text"
                name="nom"
                value={service.nom}
                onChange={handleChange}
                placeholder="Service name"
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-100"
              />
            </label>

            <label className="block text-sm font-medium text-slate-700">
              Prix
              <input
                type="number"
                name="prix"
                value={service.prix}
                onChange={handleChange}
                placeholder="Price"
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-100"
              />
            </label>

            <label className="block text-sm font-medium text-slate-700">
              Description
              <textarea
                name="description"
                value={service.description}
                onChange={handleChange}
                placeholder="Service description"
                rows="5"
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-100"
              />
            </label>
          </div>

          <div className="space-y-4 rounded-3xl bg-slate-900 p-4 text-white shadow-[0_20px_60px_-30px_rgba(15,23,42,0.9)] sm:p-5">
            <label className="block text-sm font-medium text-slate-200">
              Télécharger une image
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="mt-2 w-full rounded-2xl border border-slate-700 bg-slate-800 px-4 py-3 text-sm text-slate-100 outline-none transition file:mr-3 file:rounded-full file:border-0 file:bg-cyan-500 file:px-3 file:py-1.5 file:text-sm file:font-semibold file:text-slate-900"
              />
            </label>

            <label className="block text-sm font-medium text-slate-200">
              Image URL
              <input
                type="text"
                name="url_img"
                value={service.url_img}
                readOnly
                placeholder="Image URL"
                className="mt-2 w-full rounded-2xl border border-slate-700 bg-slate-800 px-4 py-3 text-slate-100 placeholder:text-slate-400 outline-none"
              />
            </label>

            {service.url_img && (
              <div className="overflow-hidden rounded-2xl border border-slate-700 bg-slate-800 p-2">
                <img
                  src={service.url_img}
                  alt="Service preview"
                  className="h-48 w-full rounded-xl object-cover"
                />
              </div>
            )}

            <button
              type="submit"
              className="w-full rounded-2xl bg-cyan-500 px-4 py-3 text-sm font-semibold text-slate-900 transition hover:bg-cyan-400"
            >
              Enregistrer le service
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddService;
