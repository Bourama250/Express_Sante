import { useEffect, useState } from "react";

export default function useGeolocation(defaultPosition) {
  const [position, setPosition] = useState(defaultPosition);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!navigator.geolocation) {
      setReady(false);
      return undefined;
    }

    const watchId = navigator.geolocation.watchPosition(
      (current) => {
        setPosition({
          lat: current.coords.latitude,
          lng: current.coords.longitude,
        });
        setReady(true);
      },
      () => setReady(false),
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 10000,
      },
    );

    return () => navigator.geolocation.clearWatch(watchId);
  }, []);

  return { position, ready };
}
