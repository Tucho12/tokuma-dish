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

const headingClass =
  "font-body text-xs font-bold uppercase tracking-[0.14em] text-copper";
const linkClass =
  "block text-sm leading-5 text-white/75 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-copper";

export default function Footer() {
  return (
    <footer className="relative isolate overflow-hidden bg-forest pb-28 pt-10 text-white sm:pb-24 sm:pt-12 lg:pb-20 lg:pt-14">
      <div className="container relative z-10">
        <div className="grid grid-cols-1 gap-x-6 gap-y-9 min-[360px]:grid-cols-2 sm:gap-x-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.7fr)_minmax(0,1.1fr)_minmax(0,1.5fr)] lg:gap-8 xl:gap-12">
          <div className="col-span-1 flex flex-col items-start gap-2 min-[360px]:col-span-2 min-[360px]:flex-row min-[360px]:items-center min-[360px]:gap-5 lg:col-span-1 lg:flex-col lg:items-start lg:gap-4">
            <a href="#home" aria-label="Tokuma Dish home" className="shrink-0">
              <img
                src="/logo.png"
                alt="Tokuma Dish"
                className="h-20 w-28 object-contain sm:h-24 sm:w-32"
              />
            </a>
            <p className="border-l border-copper/70 pl-4 font-body text-sm font-bold italic leading-relaxed text-copper sm:text-base lg:border-l-0 lg:pl-0">
              UNITY IN SERVICE,
              <br />
              CLEAR IN SIGNAL.
            </p>
          </div>

          <div>
            <h3 className={headingClass}>Quick Links</h3>
            <ul className="mt-4 space-y-2.5">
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
            <ul className="mt-4 space-y-2.5">
              {services.map((label) => (
                <li key={label}>
                  <a href="#services" className={linkClass}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-1 min-[360px]:col-span-2 lg:col-span-1">
            <h3 className={headingClass}>Contact Us</h3>
            <ul className="mt-4 grid gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-1">
              <li className="flex min-w-0 items-center gap-3 text-sm leading-5 text-white/80">
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white/10 text-copper">
                  <MapPin size={17} />
                </span>
                <span>Negelle Borana, Oromia, Ethiopia.</span>
              </li>

              <li>
                <a
                  href={PHONE_LINK}
                  className="flex min-w-0 items-center gap-3 text-sm leading-5 text-white/80 transition-colors hover:text-white"
                >
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white/10 text-copper">
                    <Phone size={16} />
                  </span>
                  <span>Call: {PHONE_DISPLAY}</span>
                </a>
              </li>

              <li>
                <a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noreferrer"
                  className="flex min-w-0 items-center gap-3 text-sm leading-5 text-white/80 transition-colors hover:text-white"
                >
                  <span className="relative grid size-9 shrink-0 place-items-center rounded-full bg-white/10 text-copper">
                    <MessageCircle size={20} strokeWidth={1.8} />
                    <Phone
                      size={9}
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

          <div className="col-span-1 border-t border-white/15 pt-5 text-center text-xs leading-relaxed text-white/65 min-[360px]:col-span-2 min-[360px]:text-left lg:col-span-4">
            © 2026 TOKUMA DISH. All rights reserved.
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
