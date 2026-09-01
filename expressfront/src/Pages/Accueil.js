import React from "react";

import Headers from "../composants/Headers";
import Footers from "../composants/Footers";

import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

import { useNavigate } from "react-router-dom";

// Correction icône Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

const Accueil = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Headers />

      <section className="bg-[radial-gradient(circle_at_top_left,_rgba(14,165,233,0.20),_transparent_24%),radial-gradient(circle_at_bottom_right,_rgba(239,68,68,0.12),_transparent_28%),linear-gradient(180deg,_#f8fbff_0%,_#edf6ff_100%)] px-4 py-10 sm:px-6 lg:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-5">
            <h1 className="text-[clamp(2.5rem,5.2vw,4.8rem)] font-black leading-[0.95] tracking-[-0.04em] text-slate-900">
              Express <span className="text-sky-500">SANTÉ</span>
              <sup className="align-top text-sm font-bold text-rose-500">®</sup>
            </h1>

            <h2 className="text-[clamp(1.35rem,2.6vw,2.3rem)] font-bold leading-tight text-slate-700">
              Prendre soin de vous,
              <br />
              chez vous
            </h2>

            <p className="text-lg italic text-slate-600">
              "La référence du soin à domicile au Mali"
            </p>
          </div>

          <div className="flex justify-center">
            <img
              src="/images/famille.png"
              alt="Soins à domicile"
              className="w-full max-w-[460px] rounded-3xl object-contain drop-shadow-[0_22px_40px_rgba(14,116,144,0.22)]"
            />
          </div>
        </div>

        <div className="mx-auto mt-10 grid max-w-7xl gap-4 md:grid-cols-2 xl:grid-cols-4">
          <div className="flex min-h-[225px] flex-col justify-between rounded-[1.4rem] bg-gradient-to-br from-sky-500 to-blue-600 p-5 text-white shadow-[0_18px_36px_rgba(15,23,42,0.12)]">
            <h3 className="text-[1.38rem] font-extrabold">24h/24</h3>
            <p className="text-sm leading-6 text-white/90">
              Tous nos services sont disponibles 24h/24 à domicile.
            </p>
            <button className="mt-4 rounded-full border border-white/35 bg-white/15 px-4 py-2.5 text-sm font-extrabold text-white transition hover:-translate-y-0.5">
              Voir plus
            </button>
          </div>

          <div className="flex min-h-[225px] flex-col justify-between rounded-[1.4rem] bg-gradient-to-br from-rose-500 to-red-600 p-5 text-white shadow-[0_18px_36px_rgba(15,23,42,0.12)]">
            <h3 className="text-[1.38rem] font-extrabold">De qualité</h3>
            <p className="text-sm leading-6 text-white/90">
              Nos services de soins à domicile sont assurés par une équipe de
              professionnels qualifiés.
            </p>
            <button className="mt-4 rounded-full border border-white/35 bg-white/15 px-4 py-2.5 text-sm font-extrabold text-white transition hover:-translate-y-0.5">
              Voir plus
            </button>
          </div>

          <div className="flex min-h-[225px] flex-col justify-between rounded-[1.4rem] bg-gradient-to-br from-slate-50 to-slate-300 p-5 text-slate-900 shadow-[0_18px_36px_rgba(15,23,42,0.12)]">
            <h3 className="text-[1.38rem] font-extrabold">Offre complète</h3>
            <p className="text-sm leading-6 text-slate-700">
              Notre offre s’adapte à vos besoins et peut se combiner avec des
              forfaits mensuels.
            </p>
            <button className="mt-4 rounded-full bg-slate-900 px-4 py-2.5 text-sm font-extrabold text-white transition hover:-translate-y-0.5">
              Voir plus
            </button>
          </div>

          <div className="flex min-h-[225px] flex-col justify-between rounded-[1.4rem] bg-gradient-to-br from-slate-900 to-blue-700 p-5 text-white shadow-[0_18px_36px_rgba(15,23,42,0.12)]">
            <h3 className="text-[1.38rem] font-extrabold">Nous contacter</h3>
            <p className="text-sm leading-6 text-white/90">
              Contactez-nous par mail ou téléphone. Réponse rapide garantie.
            </p>
            <button className="mt-4 rounded-full border border-white/35 bg-white/15 px-4 py-2.5 text-sm font-extrabold text-white transition hover:-translate-y-0.5">
              Voir plus
            </button>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div className="overflow-hidden rounded-[1.5rem] bg-white shadow-[0_20px_40px_rgba(15,23,42,0.10)] ring-1 ring-sky-100">
          <img
            src="domicile2.png"
            alt="Soins à domicile"
            className="h-full w-full object-cover"
          />
        </div>

        <div className="rounded-[1.5rem] bg-white p-6 shadow-[0_20px_40px_rgba(15,23,42,0.10)] ring-1 ring-sky-100 sm:p-8">
          <h2 className="mb-4 text-2xl font-black text-slate-900">
            Nos agences
          </h2>
          <p className="mb-4 text-base leading-7 text-slate-600">
            <strong className="font-extrabold text-slate-900">
              Express Santé
            </strong>
            ® est un service de soins à domicile qui vous garantit des soins de
            santé de qualité dans le confort de votre domicile ou à l’endroit
            que vous souhaitez.
          </p>
          <p className="text-base leading-7 text-slate-600">
            Vous pourrez trouver ci-dessous toutes nos agences.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div className="flex items-center justify-center">
          <img
            src="domicile11.png"
            alt="Infirmière"
            className="w-full max-w-[520px] rounded-[1.5rem] object-cover shadow-[0_20px_40px_rgba(15,23,42,0.14)]"
          />
        </div>

        <div className="flex flex-col gap-4">
          <div className="rounded-[1.5rem] bg-white p-6 shadow-[0_16px_34px_rgba(15,23,42,0.08)] ring-1 ring-sky-100 sm:p-8">
            <h3 className="mb-2 text-2xl font-black text-slate-900">
              Notre fonctionnement
            </h3>
            <p className="mb-4 text-base font-extrabold leading-7 text-slate-900">
              Chez Exprss Santé® le fonctionnement est très simple. Un service
              sur-mesure et un interlocuteur unique.
            </p>
            <button className="rounded-full bg-sky-500 px-4 py-2.5 text-sm font-extrabold text-white transition hover:bg-sky-600">
              Comment ça marche
            </button>
          </div>

          <hr className="border-sky-100" />

          <div className="rounded-[1.5rem] bg-white p-6 shadow-[0_16px_34px_rgba(15,23,42,0.08)] ring-1 ring-sky-100 sm:p-8">
            <h3 className="mb-2 text-2xl font-black text-slate-900">
              Nos équipes
            </h3>
            <p className="mb-4 text-base leading-7 text-slate-600">
              Les professionnels que vous proposent Santé Mobile® font l’objet
              d’une sélection rigoureuse. Toutes et tous justifient d’une
              formation en interne en plus de leur diplôme d’état.
            </p>
            <button className="rounded-full bg-sky-500 px-4 py-2.5 text-sm font-extrabold text-white transition hover:bg-sky-600">
              En savoir plus
            </button>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-5 px-4 pb-12 sm:px-6 lg:grid-cols-[340px_minmax(0,1fr)] lg:px-8">
        <aside className="rounded-[1.5rem] bg-gradient-to-br from-sky-50 to-cyan-100 p-6 shadow-[0_18px_40px_rgba(14,116,144,0.12)] ring-1 ring-sky-200">
          <span className="inline-flex rounded-full bg-sky-100 px-3 py-1 text-[0.72rem] font-extrabold uppercase tracking-[0.09em] text-sky-700">
            Contact & accès
          </span>
          <h3 className="mt-4 text-2xl font-black text-slate-900">
            INFORMATIONS
          </h3>

          <p className="mt-4 text-base font-semibold text-blue-700">
            SUR PLACE LUNDI – SAMEDI <br />
            <strong className="text-slate-900">8H - 18H</strong>
          </p>

          <p className="mt-4 text-base font-semibold text-blue-700">
            INTERVENTIONS À DOMICILE <br />
            <strong className="text-red-600">6H30 - 22H30</strong>
          </p>

          <p className="mt-4 text-base font-semibold text-red-600">
            ASTREINTE 24H/24 <br />
            EN CAS D’URGENCES
          </p>

          <p className="mt-4 text-base font-semibold text-blue-700">
            APPELEZ-NOUS <br />
            <strong className="text-red-600">+223 70 78 20 78</strong>
          </p>

          <h4 className="mt-6 text-lg font-black text-slate-900">
            NOS AGENCES
          </h4>
          <button
            type="button"
            onClick={() => navigate("/agences")}
            className="mt-4 w-full rounded-full bg-slate-900 px-4 py-3 text-sm font-extrabold text-white transition hover:bg-sky-600"
          >
            VOIR ICI
          </button>
        </aside>

        <div className="overflow-hidden rounded-[1.5rem] border border-sky-100 bg-white p-2 shadow-[0_22px_44px_rgba(15,23,42,0.12)]">
          <MapContainer
            center={[12.6392, -8.0029]}
            zoom={5}
            className="h-[460px] w-full rounded-[1.2rem]"
          >
            <TileLayer
              attribution="© OpenStreetMap"
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            <Marker position={[12.6392, -8.0029]}>
              <Popup>Agence Mali</Popup>
            </Marker>
          </MapContainer>
        </div>
      </section>

      <Footers />
    </div>
  );
};

export default Accueil;
