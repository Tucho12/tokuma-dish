import { useCallback, useState } from "react";

export default function useGeolocation() {
  const [coordinates, setCoordinates] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const requestLocation = useCallback(() => {
    if (typeof navigator === "undefined" || !navigator.geolocation) {
      setError("Location access is not available in this browser.");
      return;
    }

    setLoading(true);
    setError("");
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setCoordinates({
          latitude: coords.latitude,
          longitude: coords.longitude,
        });
        setLoading(false);
      },
      (locationError) => {
        const messages = {
          1: "Location permission was denied. Allow access or enter the location manually.",
          2: "Your location could not be determined. Try again or enter it manually.",
          3: "Location request timed out. Try again or enter it manually.",
        };
        setError(
          messages[locationError.code] ??
            "We could not get your location. Enter it manually instead.",
        );
        setLoading(false);
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 30000 },
    );
  }, []);

  const clearLocation = useCallback(() => {
    setCoordinates(null);
    setError("");
  }, []);

  return { coordinates, loading, error, requestLocation, clearLocation };
}