import { useEffect, useState } from "react";
import {
  ArrowRight,
  LocateFixed,
  MapPin,
  X,
} from "lucide-react";
import { WHATSAPP_NUMBER } from "../data/contact";
import useGeolocation from "../hooks/useGeolocation";

const serviceOptions = [
  "Dish Installation",
  "Frequency Setup",
  "TV & Receiver Setup",
  "Signal Troubleshooting",
];

export default function BookingModal({ isOpen, onClose }) {
  const [locationMode, setLocationMode] = useState("gps");
  const [submitStatus, setSubmitStatus] = useState("");
  const [submitTone, setSubmitTone] = useState("");
  const { coordinates, loading, error, requestLocation, clearLocation } =
    useGeolocation();

  useEffect(() => {
    if (!isOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };

    setLocationMode("gps");
    setSubmitStatus("");
    setSubmitTone("");
    clearLocation();
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose, clearLocation]);

  if (!isOpen) return null;

  const selectLocationMode = (mode) => {
    setLocationMode(mode);
    setSubmitStatus("");
    setSubmitTone("");
    if (mode === "manual") clearLocation();
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitStatus("");
    setSubmitTone("");

    const formData = new FormData(event.currentTarget);
    const customer = String(formData.get("customer") ?? "").trim();
    const phone = String(formData.get("phone") ?? "").trim();
    const service = String(formData.get("service") ?? "").trim();
    const manualLocation = String(formData.get("location") ?? "").trim();
    const additionalInfo = String(formData.get("additionalInfo") ?? "").trim();

    if (locationMode === "gps" && !coordinates) {
      setSubmitStatus("Get your GPS location before sending the request.");
      setSubmitTone("error");
      return;
    }

    const location =
      locationMode === "gps"
        ? `https://www.google.com/maps/search/?api=1&query=${coordinates.latitude},${coordinates.longitude}`
        : manualLocation;

    const message = [
      "TOKUMA DISH — NEW BOOKING REQUEST",
      "",
      `Customer: ${customer}`,
      `Phone: ${phone}`,
      `Service: ${service}`,
      `Location: ${location}`,
      `Additional information: ${additionalInfo || "None"}`,
      "",
      "Please contact the customer to confirm the service.",
    ].join("\n");
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.location.assign(url);
  };

  const formattedCoordinates = coordinates
    ? `${coordinates.latitude.toFixed(5)}, ${coordinates.longitude.toFixed(5)}`
    : "";

  return (
    <div
      className="booking-overlay"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        className="booking-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-title"
      >
        <header className="booking-dialog-header">
          <div>
            <h2 id="booking-title">Book a Technician</h2>
          </div>
          <div className="booking-header-actions">
            <img
              className="booking-logo"
              src="/logo.png"
              alt="Tokuma Dish"
            />
            <button
              type="button"
              className="booking-close"
              onClick={onClose}
              aria-label="Close booking form"
            >
              <X size={21} />
            </button>
          </div>
        </header>

        <div className="booking-dialog-content">
          <form className="booking-form" onSubmit={handleSubmit}>
            <div className="booking-fields">
              <label className="booking-field">
                <span>Customer name <b>*</b></span>
                <input
                  type="text"
                  name="customer"
                  autoComplete="name"
                  placeholder="Your full name"
                  required
                  autoFocus
                />
              </label>

              <label className="booking-field">
                <span>Phone number <b>*</b></span>
                <input
                  type="tel"
                  name="phone"
                  autoComplete="tel"
                  placeholder="0912345678"
                  required
                />
              </label>

              <label className="booking-field booking-field-wide">
                <span>Choose service <b>*</b></span>
                <select name="service" defaultValue={serviceOptions[0]} required>
                  {serviceOptions.map((service) => (
                    <option key={service} value={service}>
                      {service}
                    </option>
                  ))}
                </select>
              </label>

              <div className="booking-field booking-field-wide">
                <span>Customer location</span>
                <div className="booking-location-options">
                  <label className={locationMode === "gps" ? "selected" : ""}>
                    <input
                      type="radio"
                      name="locationMode"
                      value="gps"
                      checked={locationMode === "gps"}
                      onChange={() => selectLocationMode("gps")}
                    />
                    <LocateFixed size={17} />
                    Current location
                  </label>
                  <label className={locationMode === "manual" ? "selected" : ""}>
                    <input
                      type="radio"
                      name="locationMode"
                      value="manual"
                      checked={locationMode === "manual"}
                      onChange={() => selectLocationMode("manual")}
                    />
                    <MapPin size={17} />
                    Enter manually
                  </label>
                </div>
              </div>

              {locationMode === "gps" ? (
                <div className="booking-gps-panel booking-field-wide">
                  <button
                    type="button"
                    className="booking-location-button"
                    onClick={requestLocation}
                    disabled={loading}
                  >
                    <LocateFixed size={17} />
                    {loading ? "Getting your location..." : "Get my location"}
                  </button>
                  {formattedCoordinates && (
                    <p className="booking-coordinate">
                      Coordinates: {formattedCoordinates}
                    </p>
                  )}
                  {error && <p className="booking-error" role="alert">{error}</p>}
                </div>
              ) : (
                <label className="booking-field booking-field-wide">
                  <span>Service address <b>*</b></span>
                  <input
                    type="text"
                    name="location"
                    placeholder="Town, kebele, or nearby landmark"
                    required
                  />
                </label>
              )}

              <label className="booking-field booking-field-wide">
                <span>Additional information <small>(optional)</small></span>
                <textarea
                  name="additionalInfo"
                  rows="3"
                  placeholder="Tell us what you need help with"
                />
              </label>
            </div>

            {submitStatus && (
              <p
                className={`booking-status ${submitTone}`}
                role={submitTone === "error" ? "alert" : "status"}
                aria-live="polite"
              >
                {submitStatus}
              </p>
            )}

            <button type="submit" className="booking-submit">
              Send Request
              <ArrowRight size={17} />
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}