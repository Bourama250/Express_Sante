import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { apiFetch } from "../utils/api";

import Headers from "./Headers";
import Footers from "./Footers";
import Service from "./Service";

const Services = () => {
  const navigate = useNavigate();
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const handleBookService = (service) => {
    navigate(`/reserver?serviceId=${encodeURIComponent(service.id)}`, {
      state: { service },
    });
  };

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const response = await apiFetch(
          "http://localhost:8081/express/services",
        );

        if (!response.ok) {
          throw new Error(`Erreur de chargement (${response.status})`);
        }

        const data = await response.json();
        setServices(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error("Error fetching services:", error);
        setError(
          error.message ||
            "Impossible de charger les services. Vérifiez que le serveur est démarré.",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Headers />

      <section className="relative overflow-hidden bg-[linear-gradient(180deg,_#f8fbff_0%,_#edf6ff_100%)] px-4 py-10 sm:px-6 lg:px-8">
        <div className="absolute left-0 top-0 h-72 w-72 rounded-full bg-sky-300/20 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-64 w-64 rounded-full bg-blue-500/20 blur-3xl" />

        <div className="relative mx-auto max-w-7xl">
          <div className="mb-6 flex flex-wrap items-center gap-3 text-sm font-semibold text-sky-700">
            <span className="rounded-full bg-sky-100 px-3 py-1">
              Express Santé
            </span>
            <span className="rounded-full bg-white px-3 py-1 text-slate-600 shadow-sm ring-1 ring-slate-200">
              Services à domicile
            </span>
          </div>

          <div className="grid items-center gap-6 lg:grid-cols-[1fr_400px]">
            <div>
              <h1 className="text-[clamp(2.35rem,4.8vw,4rem)] font-black leading-none tracking-tight text-slate-900">
                Nos Services
              </h1>
              <p className="mt-3 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
                Découvrez une offre complète pensée pour répondre à vos besoins,
                avec des services de qualité, personnalisés et accessibles en
                toute simplicité.
              </p>
            </div>

            <div className="overflow-hidden rounded-[1.8rem] bg-white p-2 shadow-[0_24px_60px_rgba(14,116,144,0.14)] ring-1 ring-sky-100">
              <img
                src="IMG-20251010-WA0015.jpg"
                alt="Services Express Santé"
                className="h-[230px] w-full rounded-[1.3rem] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-6 flex items-center justify-between gap-3">
          <div>
            <h2 className="text-2xl font-black text-slate-900 sm:text-3xl">
              Offres disponibles
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Une sélection de services conçue pour un accompagnement rapide et
              fiable.
            </p>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {loading ? (
            Array.from({ length: 6 }).map((_, index) => (
              <div
                key={index}
                className="animate-pulse rounded-[1.5rem] bg-white p-4 shadow-[0_18px_40px_rgba(15,23,42,0.08)] ring-1 ring-slate-200"
              >
                <div className="h-56 rounded-2xl bg-slate-200" />
                <div className="mt-4 h-4 w-24 rounded bg-slate-200" />
                <div className="mt-3 h-7 w-40 rounded bg-slate-200" />
                <div className="mt-4 h-4 w-full rounded bg-slate-200" />
                <div className="mt-2 h-4 w-2/3 rounded bg-slate-200" />
                <div className="mt-5 h-10 rounded-lg bg-slate-200" />
              </div>
            ))
          ) : error ? (
            <div className="rounded-[1.5rem] bg-red-50 p-6 text-red-700 shadow-[0_18px_40px_rgba(15,23,42,0.08)] ring-1 ring-red-200 md:col-span-2 xl:col-span-3">
              {error}
            </div>
          ) : services.length === 0 ? (
            <div className="rounded-[1.5rem] bg-white p-6 text-slate-600 shadow-[0_18px_40px_rgba(15,23,42,0.08)] ring-1 ring-slate-200 md:col-span-2 xl:col-span-3">
              No services found.
            </div>
          ) : (
            services.map((service) => (
              <Service
                key={service.id ?? service.nom}
                service={service}
                onBook={handleBookService}
              />
            ))
          )}
        </div>
      </section>

      <Footers />
    </div>
  );
};

export default Services;
