import { useEffect, useState } from "react";
import {
  ArrowRight,
  LocateFixed,
  MapPin,
  MessageCircle,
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
  const [locationMode, setLocationMode] = useState("manual");
  const [submitStatus, setSubmitStatus] = useState("");
  const [submitTone, setSubmitTone] = useState("");
  const [whatsAppUrl, setWhatsAppUrl] = useState("");
  const { coordinates, loading, error, requestLocation, clearLocation } =
    useGeolocation();

  useEffect(() => {
    if (!isOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const selectLocationMode = (mode) => {
    setLocationMode(mode);
    setSubmitStatus("");
    setSubmitTone("");
    setWhatsAppUrl("");
    if (mode === "manual") clearLocation();
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmitStatus("");
    setSubmitTone("");
    setWhatsAppUrl("");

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

    const locationQuery =
      locationMode === "gps"
        ? `${coordinates.latitude},${coordinates.longitude}`
        : manualLocation;
    const locationLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(locationQuery)}`;

    const message = [
      "TOKUMA DISH — NEW BOOKING REQUEST",
      "",
      `Customer: ${customer}`,
      `Phone: ${phone}`,
      `Service: ${service}`,
      `Location: ${locationLink}`,
      `Additional information: ${additionalInfo || "None"}`,
      "",
      "Please contact the customer to confirm the service.",
    ].join("\n");
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    setWhatsAppUrl(url);

    const whatsappWindow = window.open(url, "_blank");
    if (whatsappWindow) {
      whatsappWindow.opener = null;
      setSubmitStatus("WhatsApp opened with your request. Press Send in WhatsApp to submit it.");
      setSubmitTone("success");
    } else {
      setSubmitStatus("Your browser blocked the new tab. Use the WhatsApp link below.");
      setSubmitTone("error");
    }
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
            <p>Fill in your details and request our service.</p>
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
                <p className="booking-hint">
                  You can book for yourself or another person.
                </p>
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
                    Use current location (GPS)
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
                    Enter location manually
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

            {whatsAppUrl && (
              <a
                className="booking-whatsapp-link"
                href={whatsAppUrl}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle size={18} />
                Continue to WhatsApp
              </a>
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