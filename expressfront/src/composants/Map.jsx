import { useEffect, useRef, useState } from "react";
import mapboxgl from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";

const agenceMali = [-8.0029, 12.6392];
const mapboxAccessToken =
  process.env.REACT_APP_MAPBOX_ACCESS_TOKEN ||
  process.env.REACT_APP_GOOGLE_MAPBOX_API_KEY;

function Map({ userPosition, locationReady = false }) {
  const mapRef = useRef(null);
  const mapContainerRef = useRef(null);
  const userMarkerRef = useRef(null);
  const [mapError, setMapError] = useState("");

  useEffect(() => {
    if (!mapboxAccessToken || !mapContainerRef.current) return undefined;

    const map = new mapboxgl.Map({
      accessToken: mapboxAccessToken,
      container: mapContainerRef.current,
      style: "mapbox://styles/mapbox/streets-v12",
      center: agenceMali,
      zoom: 5,
    });
    mapRef.current = map;

    const agenceMarker = new mapboxgl.Marker({ color: "#ef4444" })
      .setLngLat(agenceMali)
      .setPopup(new mapboxgl.Popup().setText("Agence Mali"))
      .addTo(map);

    const handleMapError = (event) => {
      console.error("Erreur de chargement Mapbox :", event.error);
      setMapError("Impossible de charger la carte. Vérifiez le jeton Mapbox et votre connexion.");
    };
    map.on("error", handleMapError);

    return () => {
      map.off("error", handleMapError);
      agenceMarker.remove();
      userMarkerRef.current?.remove();
      userMarkerRef.current = null;
      map.remove();
      mapRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    if (!locationReady || !userPosition) {
      userMarkerRef.current?.remove();
      userMarkerRef.current = null;
      map.easeTo({ center: agenceMali, zoom: 5 });
      return;
    }

    const userCoordinates = [userPosition.lng, userPosition.lat];
    if (!userMarkerRef.current) {
      userMarkerRef.current = new mapboxgl.Marker({ color: "#06b6d4" })
        .setLngLat(userCoordinates)
        .setPopup(new mapboxgl.Popup().setText("Vous êtes ici"))
        .addTo(map);
    } else {
      userMarkerRef.current.setLngLat(userCoordinates);
    }

    map.easeTo({ center: userCoordinates, zoom: 12 });
  }, [locationReady, userPosition]);

  if (!mapboxAccessToken) {
    return (
      <div role="alert" className="flex h-[340px] items-center justify-center rounded-2xl bg-slate-100 p-6 text-center text-sm text-slate-700">
        La carte n’est pas configurée. Ajoutez REACT_APP_MAPBOX_ACCESS_TOKEN aux variables d’environnement.
      </div>
    );
  }

  return (
    <div className="relative">
      {mapError && (
        <p role="alert" className="absolute inset-x-3 top-3 z-10 rounded-lg bg-white/95 p-3 text-sm text-red-700 shadow">
          {mapError}
        </p>
      )}
      <div
        ref={mapContainerRef}
        role="region"
        aria-label="Carte des agences"
        className="h-[340px] w-full rounded-2xl sm:h-[460px]"
      />
    </div>
  );
}

export default Map;
