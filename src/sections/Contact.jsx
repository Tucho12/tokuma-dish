import {
  CalendarDays,
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import {
  PHONE_DISPLAY,
  PHONE_LINK,
  WHATSAPP_LINK,
} from "../data/contact";
const CONTACT_LOCATION = "Negelle Borana, Oromia, Ethiopia";
const MAP_LINK = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONTACT_LOCATION)}`;
const MAP_EMBED = `https://www.google.com/maps?q=${encodeURIComponent(CONTACT_LOCATION)}&output=embed`;

const details = [
  { icon: MapPin, label: "Negelle Borana, Oromia, Ethiopia." },
  { icon: Phone, label: PHONE_DISPLAY, href: PHONE_LINK },
  {
    icon: MessageCircle,
    label: `WhatsApp: ${PHONE_DISPLAY}`,
    href: WHATSAPP_LINK,
  },
  { icon: Clock, label: "Working Hours:  Mon – Sat, 8AM – 6PM." },
];

const actionClass = `
  group flex min-w-0 w-full items-center justify-center gap-2.5 rounded-xl bg-forest
  px-4 py-3.5 text-center text-sm font-semibold text-white
  shadow-[0_8px_18px_rgba(1,51,40,0.28)]
  transition duration-300 hover:-translate-y-0.5 hover:bg-[#024b3a]
  focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2
  focus-visible:outline-copper
`;
const actionStyle = { color: "#fff" };

export default function Contact({ onBook }) {
  return (
    <section id="contact" className="bg-forest">
      <div className="rounded-b-[30px] bg-[#F7EFE6] pb-10 pt-8 shadow-[0_16px_30px_rgba(0,0,0,0.2)] sm:rounded-b-[40px] sm:pb-12 md:pb-14">
        <div className="container">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-8 xl:grid-cols-[minmax(0,0.9fr)_minmax(0,1.35fr)_minmax(220px,0.75fr)] xl:items-center">
            <div className="min-w-0 rounded-2xl border border-forest/10 bg-white/65 p-5 shadow-[0_8px_24px_rgba(16,12,13,0.06)] sm:p-6">
              <h2 className="font-heading text-xl font-bold uppercase tracking-tight text-charcoal sm:text-2xl">
                Let’s Get You Connected.
              </h2>

              <ul className="mt-5 space-y-3.5">
                {details.map(({ icon: Icon, label, href }) => (
                  <li
                    key={label}
                    className="flex min-w-0 items-center gap-3 text-sm leading-snug text-charcoal"
                  >
                    <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#F7EFE6] text-forest">
                      <Icon size={17} strokeWidth={2.1} />
                    </span>
                    {href ? (
                      <a
                        href={href}
                        className="min-w-0 wrap-break transition-colors hover:text-[#C4622D]"
                      >
                        {label}
                      </a>
                    ) : (
                      <span className="min-w-0">{label}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            <div
              className="
                group relative isolate h-60 min-w-0 overflow-hidden rounded-2xl
                border border-forest/10 bg-[#E9E5DA] shadow-[0_10px_28px_rgba(16,12,13,0.14)]
                sm:h-72 xl:h-80
              "
            >
              <iframe
                title="Google Maps showing Negelle Borana, Oromia, Ethiopia"
                src={MAP_EMBED}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="absolute inset-0 h-full w-full border-0"
              />
              <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-linear-to-b from-forest/15 to-transparent" />
              <div className="absolute left-3 right-3 top-3 flex items-start justify-between gap-2 sm:left-4 sm:right-4 sm:top-4">
                <span className="inline-flex items-center gap-2 rounded-full bg-white/95 px-3 py-2 text-xs font-bold text-forest shadow-md sm:text-sm">
                  <MapPin size={16} />
                  Negelle Borana
                </span>
                <a
                  href={MAP_LINK}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-forest text-cream shadow-md transition-colors hover:bg-[#024b3a] sm:w-auto sm:gap-2 sm:px-3"
                  aria-label="Open Negelle Borana in Google Maps"
                >
                  <ExternalLink size={16} />
                  <span className="hidden text-xs font-semibold sm:inline">
                    Open map
                  </span>
                </a>
              </div>
            </div>

            <div className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-3 md:col-span-2 xl:col-span-1 xl:grid-cols-1">
              <a href={PHONE_LINK} className={actionClass} style={actionStyle}>
                <Phone size={19} />
                Call Us
              </a>

              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noreferrer"
                className={actionClass}
                style={actionStyle}
              >
                <MessageCircle size={19} />
                Chat on WhatsApp
              </a>

              <button
                type="button"
                onClick={onBook}
                className={actionClass}
                style={actionStyle}
              >
                <CalendarDays size={19} />
                Book a Service
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
