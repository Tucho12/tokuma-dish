import { MapPin, MessageCircle, Phone } from "lucide-react";
import {
  PHONE_DISPLAY,
  PHONE_LINK,
  WHATSAPP_LINK,
} from "../data/contact";

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

const services = [
  "Dish Installation",
  "Frequency Setup",
  "TV & Receiver Setup",
  "Signal Troubleshooting",
];

const headingClass = "font-body text-[15px] font-semibold text-white";
const linkClass =
  "block text-[12.5px] leading-none text-white/95 transition-colors hover:text-copper";

export default function Footer() {
  return (
    <footer className="relative isolate overflow-hidden bg-forest pb-24 pt-8 text-white lg:pb-20 lg:pt-6">
      <div className="container">
        <div className="flex flex-col gap-9 lg:grid lg:grid-cols-[17%_22%_11%_15%_19%_1fr] lg:items-center lg:gap-0">
          {/* Logo */}
          <a href="#home" className="self-start lg:self-center">
            <img
              src="/logo.png"
              alt="Tokuma Dish"
              className="h-24 w-auto object-contain lg:h-26"
            />
          </a>

          {/* Tagline with divider on the left */}
          <div className="flex items-center lg:h-19 lg:border-l lg:border-white/80 lg:pl-8">
            <p className="font-body text-[16px] font-bold italic leading-snug text-copper">
              UNITY IN SERVICE,
              <br />
              CLEAR IN SIGNAL.
            </p>
          </div>

          {/* Quick Links */}
          <div className="max-lg:hidden lg:block">
            <h3 className={headingClass}>Quick Links</h3>
            <ul className="mt-3.5 space-y-2.25">
              {quickLinks.map(({ label, href }) => (
                <li key={label}>
                  <a href={href} className={linkClass}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Our Services */}
          <div className="max-lg:hidden lg:block">
            <h3 className={headingClass}>Our Services</h3>
            <ul className="mt-3.5 space-y-2.25">
              {services.map((label) => (
                <li key={label}>
                  <a href="#services" className={linkClass}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Mobile: links in a grid */}
          <div className="grid grid-cols-2 gap-8 lg:hidden">
            <div>
              <h3 className={headingClass}>Quick Links</h3>
              <ul className="mt-3.5 space-y-2.25">
                {quickLinks.map(({ label, href }) => (
                  <li key={label}>
                    <a href={href} className={linkClass}>
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className={headingClass}>Our Services</h3>
              <ul className="mt-3.5 space-y-2.25">
                {services.map((label) => (
                  <li key={label}>
                    <a href="#services" className={linkClass}>
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Contact Us */}
          <div>
            <h3 className={headingClass}>Contact Us</h3>
            <ul className="mt-3 space-y-3">
              <li className="flex items-center gap-3 text-[11.5px] text-white/95">
                <span className="grid size-6.5 shrink-0 place-items-center rounded-full bg-white text-forest">
                  <MapPin size={16} fill="currentColor" strokeWidth={1.5} />
                </span>
                <span>Yabelo, Borana, Oromia, Ethiopia.</span>
              </li>

              <li>
                <a
                  href={PHONE_LINK}
                  className="flex items-center gap-3 text-[11.5px] text-white/95 transition-colors hover:text-copper"
                >
                  <span className="grid size-6.5 shrink-0 place-items-center rounded-full bg-white text-forest">
                    <Phone size={14} />
                  </span>
                  <span>Call: {PHONE_DISPLAY}</span>
                </a>
              </li>

              <li>
                <a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 text-[11.5px] text-white/95 transition-colors hover:text-copper"
                >
                  {/* WhatsApp-style icon */}
                  <span className="relative grid size-6.5 shrink-0 place-items-center">
                    <MessageCircle size={26} strokeWidth={1.8} />
                    <Phone
                      size={11}
                      strokeWidth={2.4}
                      className="absolute"
                      fill="currentColor"
                    />
                  </span>
                  <span>WhatsApp: {PHONE_DISPLAY}</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Copyright with divider on the left */}
          <div className="flex items-center lg:h-19 lg:border-l lg:border-white/80 lg:pl-7">
            <p className="text-[11.5px] leading-[1.6] text-white/95">
              © 2026 TOKUMA DISH.
              <br />
              All rights reserved.
            </p>
          </div>
        </div>
      </div>

      {/* Dark wave across the bottom */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-24 w-full"
      >
        <path
          d="M0 46 C220 6 470 96 760 74 S1180 42 1440 92 V120 H0Z"
          fill="#022A20"
        />
      </svg>

      {/* Copper swoosh + cream corner, bottom right */}
      <svg
        aria-hidden="true"
        viewBox="0 0 260 90"
        className="pointer-events-none absolute bottom-0 right-0 -z-10 h-auto w-52 md:w-72 lg:w-[26%]"
      >
        <path
          d="M10 56 C110 58 205 34 260 2 L260 20 C200 54 110 72 10 56Z"
          fill="#CC8B65"
        />
        <path
          d="M0 90 C4 70 8 62 10 56 C110 72 200 54 260 20 V90Z"
          fill="#EADFD0"
        />
      </svg>
    </footer>
  );
}
