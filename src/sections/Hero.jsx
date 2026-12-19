import { ArrowRight, CalendarDays, Phone } from "lucide-react";
import { PHONE_LINK } from "../data/contact";

export default function Hero({ onBook }) {
  return (
    <section className="hero" id="home">
      <div className="hero-image" aria-hidden="true" />

      <div className="hero-content container">
        <div className="hero-copy" data-reveal="fade-up">
          <h1>
            Reliable Satellite
            <br />
            TV Solutions,
            <br />
            Right at <span>Your Doorstep.</span>
          </h1>

          <div className="hero-divider" />

          <p>
            Professional satellite dish installation, frequency configuration,
            TV setup and signal troubleshooting.
          </p>

          <div className="hero-actions">
            <button className="btn btn-copper" onClick={onBook}>
              <CalendarDays size={20} />
              <span>Book a Technician</span>
              <ArrowRight size={16} />
            </button>

            <a href={PHONE_LINK} className="btn btn-outline">
              <Phone size={18} />
              <span>Call Us Now</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
