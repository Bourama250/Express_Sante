import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, Circle } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

const defaultCenter = [12.6392, -8.0029];

export default function MapSection() {
  const [userPosition, setUserPosition] = useState(defaultCenter);
  const [locationReady, setLocationReady] = useState(false);

  useEffect(() => {
    if (!navigator.geolocation) {
      setLocationReady(false);
      return undefined;
    }

    const watchId = navigator.geolocation.watchPosition(
      (position) => {
        const nextPosition = [
          position.coords.latitude,
          position.coords.longitude,
        ];
        setUserPosition(nextPosition);
        setLocationReady(true);
      },
      () => {
        setLocationReady(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 10000,
      },
    );

    return () => navigator.geolocation.clearWatch(watchId);
  }, []);

  return (
    <section className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
      <div className="rounded-3xl bg-slate-900 p-5 text-white shadow-[0_20px_60px_-30px_rgba(15,23,42,0.9)] sm:p-6">
        <span className="inline-flex rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-cyan-200">
          Contact & accès
        </span>
        <h3 className="mt-4 text-2xl font-bold">INFORMATIONS</h3>

        <div className="mt-5 space-y-4 text-sm">
          <p className="rounded-2xl bg-white/10 px-4 py-3">
            SUR PLACE LUNDI – SAMEDI <br />
            <strong className="text-cyan-200">8H - 18H</strong>
          </p>

          <p className="rounded-2xl bg-white/10 px-4 py-3">
            INTERVENTIONS À DOMICILE <br />
            <strong className="text-cyan-200">6H30 - 22H30</strong>
          </p>

          <p className="rounded-2xl bg-white/10 px-4 py-3">
            ASTREINTE 24H/24 <br />
            <strong className="text-rose-300">EN CAS D’URGENCES</strong>
          </p>

          <p className="rounded-2xl bg-white/10 px-4 py-3">
            APPELEZ-NOUS <br />
            <strong className="text-rose-300">+223 96 96 96 17</strong> <br />
            <strong className="text-rose-300">+33 6 51 99 35 08</strong>
          </p>
        </div>

        <h4 className="mt-5 text-lg font-semibold">NOS AGENCES</h4>
        <button
          type="button"
          className="mt-3 rounded-2xl bg-cyan-500 px-4 py-2 text-sm font-semibold text-slate-900 transition hover:bg-cyan-400"
        >
          VOIR ICI
        </button>
      </div>

      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-3 shadow-sm">
        <div className="mb-3 flex items-center justify-between gap-3 px-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">
              Position actuelle
            </p>
            <p className="text-sm text-slate-700">
              {locationReady
                ? "Votre localisation est active"
                : "Localisation non disponible"}
            </p>
          </div>
        </div>

        <MapContainer
          center={userPosition}
          zoom={locationReady ? 12 : 5}
          className="h-[340px] w-full rounded-2xl"
        >
          <TileLayer
            attribution="© OpenStreetMap"
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {locationReady && (
            <>
              <Circle center={userPosition} radius={1000} color="#06b6d4" />
              <Marker position={userPosition}>
                <Popup>Vous êtes ici</Popup>
              </Marker>
            </>
          )}

          <Marker position={[12.6392, -8.0029]}>
            <Popup>Agence Mali</Popup>
          </Marker>
        </MapContainer>
      </div>
    </section>
  );
}
