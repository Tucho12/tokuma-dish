import {
  CalendarDays,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";

/* ⚠️ Replace with the real numbers */
const PHONE_DISPLAY = "+251 9XX XXX XXX";
const PHONE_LINK = "tel:+2519XXXXXXXX";
const WHATSAPP_LINK = "https://wa.me/2519XXXXXXXX";
const MAP_LINK =
  "https://www.google.com/maps/search/?api=1&query=Yabelo+Borana+Oromia+Ethiopia";

const details = [
  { icon: MapPin, label: "Yabelo, Borana, Oromia, Ethiopia." },
  { icon: Phone, label: PHONE_DISPLAY, href: PHONE_LINK },
  {
    icon: MessageCircle,
    label: `WhatsApp: ${PHONE_DISPLAY}`,
    href: WHATSAPP_LINK,
  },
  { icon: Clock, label: "Working Hours:  Mon – Sat, 8AM – 6PM." },
];

const actionClass = `
  group flex w-full items-center gap-3 rounded-full bg-forest
  px-6 py-3.5 text-sm font-semibold text-cream
  shadow-[0_8px_18px_rgba(1,51,40,0.28)]
  transition duration-300 hover:-translate-y-0.5 hover:bg-[#024b3a]
`;

/* Stylised map: soft base, green park area, yellow roads */
function MapArt() {
  return (
    <svg
      viewBox="0 0 400 200"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className="absolute inset-0 h-full w-full"
    >
      <rect width="400" height="200" fill="#E9E5DA" />

      {/* green area */}
      <path d="M232 210 C250 150 330 138 410 112 L410 210Z" fill="#CFE2B5" />
      <path d="M-10 -10 L90 -10 C70 20 30 30 -10 24Z" fill="#DCE8C6" />

      {/* minor streets */}
      <g stroke="#F6F2E8" strokeWidth="3" fill="none" strokeLinecap="round">
        <path d="M-10 100 L410 150" />
        <path d="M60 -10 L90 210" />
        <path d="M210 -10 L250 210" />
        <path d="M350 -10 L370 210" />
        <path d="M-10 175 C100 165 180 190 300 176" />
      </g>

      {/* main roads */}
      <g fill="none" strokeLinecap="round">
        <path
          d="M-10 142 C80 122 140 92 230 72 S360 40 420 18"
          stroke="#E6CB74"
          strokeWidth="9"
        />
        <path
          d="M-10 142 C80 122 140 92 230 72 S360 40 420 18"
          stroke="#F6E6A6"
          strokeWidth="5.5"
        />
        <path
          d="M120 -10 C130 60 150 120 140 210"
          stroke="#fff"
          strokeWidth="5"
        />
        <path
          d="M300 -10 C290 60 310 120 332 210"
          stroke="#F4E7B0"
          strokeWidth="5"
        />
        <path d="M-10 58 C100 70 200 40 410 92" stroke="#fff" strokeWidth="4" />
      </g>
    </svg>
  );
}

export default function Contact({ onBook }) {
  return (
    /* Forest background shows behind the rounded bottom corners */
    <section id="contact" className="bg-forest">
      <div className="rounded-b-[34px] bg-[#F7EFE6] pb-12 pt-6 shadow-[0_16px_30px_rgba(0,0,0,0.25)] md:rounded-b-[48px] md:pb-14">
        <div className="container">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:gap-0">
            {/* Details */}
            <div className="lg:w-[36%] lg:shrink-0 lg:border-r lg:border-copper/50 lg:pr-8">
              <h2 className="font-heading text-2xl font-bold uppercase tracking-tight text-charcoal sm:text-[26px]">
                Let’s Get You Connected.
              </h2>

              <ul className="mt-4 space-y-2.5">
                {details.map(({ icon: Icon, label, href }) => (
                  <li
                    key={label}
                    className="flex items-center gap-3 text-sm text-charcoal"
                  >
                    <Icon
                      className="shrink-0 text-charcoal"
                      size={19}
                      strokeWidth={2.2}
                    />
                    {href ? (
                      <a
                        href={href}
                        className="transition-colors hover:text-[#C4622D]"
                      >
                        {label}
                      </a>
                    ) : (
                      <span>{label}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            {/* Map */}
            <a
              href={MAP_LINK}
              target="_blank"
              rel="noreferrer"
              aria-label="Open Yabelo on Google Maps"
              className="
                relative block h-44 overflow-hidden rounded-2xl
                shadow-[0_8px_22px_rgba(16,12,13,0.14)]
                transition-shadow duration-300 hover:shadow-[0_12px_28px_rgba(16,12,13,0.22)]
                lg:mx-8 lg:h-33 lg:flex-1
              "
            >
              <MapArt />

              {/* Pin + label */}
              <div className="absolute left-1/2 top-1/2 flex translate-x-[58%] -translate-y-1/2 items-center gap-1">
                <svg
                  viewBox="0 0 32 40"
                  className="h-9 w-7 drop-shadow-md"
                  aria-hidden="true"
                >
                  <path
                    d="M16 0C7.2 0 0 7 0 15.6 0 27 16 40 16 40s16-13 16-24.4C32 7 24.8 0 16 0Z"
                    fill="#100C0D"
                  />
                  <circle cx="16" cy="15" r="6" fill="#E3DCD2" />
                </svg>
                <span className="rounded-md bg-forest px-3 py-1 font-heading text-base font-bold text-[#E8D8B8] shadow-md">
                  Yabelo
                </span>
              </div>
            </a>

            {/* Actions */}
            <div className="flex w-full flex-col gap-3 sm:mx-auto sm:max-w-xs lg:w-[24%] lg:max-w-none lg:shrink-0 lg:pl-0">
              <a href={PHONE_LINK} className={actionClass}>
                <Phone size={19} />
                Call Us
              </a>

              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noreferrer"
                className={actionClass}
              >
                <MessageCircle size={19} />
                Chat on WhatsApp
              </a>

              <button type="button" onClick={onBook} className={actionClass}>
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
