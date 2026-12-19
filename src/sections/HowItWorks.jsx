import {
  ChevronRight,
  HardHat,
  MapPin,
  MessageCircle,
  MousePointerClick,
} from "lucide-react";

const steps = [
  {
    number: "01",
    icon: MousePointerClick,
    title: "Choose Your Service",
    description: "Select the service you need.",
  },
  {
    number: "02",
    icon: MapPin,
    title: "Share Your Location",
    description: "Provide your GPS location or address.",
  },
  {
    number: "03",
    icon: MessageCircle,
    title: "Send Your Request",
    description: "Through WhatsApp.",
  },
  {
    number: "04",
    icon: HardHat,
    title: "We Come to You",
    description: "Our technician visits your location.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-[#F7EFE6] pb-10 pt-0 md:pb-14">
      <div className="container">
        <div className="flex flex-col gap-6 xl:flex-row xl:items-center xl:gap-0">
          {/* Intro */}
          <div className="text-center xl:w-[27%] xl:shrink-0 xl:border-r xl:border-copper/40 xl:pr-8 xl:text-left">
            <span className="font-heading text-sm font-bold uppercase tracking-wide text-[#C4622D]">
              How It Works
            </span>

            <h2 className="mt-1 font-heading text-2xl font-bold leading-tight tracking-tight text-charcoal sm:text-[26px]">
              Get Connected in
              <br />
              Four Simple Steps.
            </h2>

            <div className="mt-2 flex items-center justify-center gap-2 xl:justify-start">
              <span className="h-px w-6 bg-[#C4622D]" />
              <span className="text-xs font-semibold text-charcoal">
                Fast. Easy. Reliable.
              </span>
            </div>
          </div>

          {/* Steps */}
          <ol className="grid flex-1 grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4 xl:gap-0">
            {steps.map(({ number, icon: Icon, title, description }, i) => (
              <li
                key={number}
                className="relative flex flex-col items-center text-center sm:px-3 xl:px-5"
              >
                {/* number + icon */}
                <div className="flex items-center gap-3">
                  <span className="grid size-9 place-items-center rounded-full bg-forest text-xs font-bold text-cream">
                    {number}
                  </span>
                  <Icon className="text-forest" size={28} strokeWidth={1.8} />
                </div>

                <h3 className="mt-3 font-body text-[13px] font-bold text-charcoal">
                  {title}
                </h3>

                <p className="mt-1 max-w-37.5 text-xs leading-snug text-charcoal/80">
                  {description}
                </p>

                {/* chevron between steps */}
                {i < steps.length - 1 && (
                  <ChevronRight
                    aria-hidden="true"
                    size={28}
                    strokeWidth={1.4}
                    className="absolute right-0 top-4 hidden translate-x-1/2 text-copper xl:block"
                  />
                )}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
