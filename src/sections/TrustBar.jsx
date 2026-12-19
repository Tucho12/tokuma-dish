import { ShieldCheck, Signal, House, Headset } from "lucide-react";

const trustItems = [
  {
    icon: ShieldCheck,
    title: "Professional",
    subtitle: "Installation",
  },
  {
    icon: Signal,
    title: "Reliable Signal",
    subtitle: "Setup",
  },
  {
    icon: House,
    title: "Convenient Home",
    subtitle: "Service",
  },
  {
    icon: Headset,
    title: "Customer-Focused",
    subtitle: "Support",
  },
];

export default function TrustBar() {
  return (
    <section className="relative z-20 -my-10">
      <div
        className="
        container
        min-h-20
        grid grid-cols-2 md:grid-cols-4
        items-center
        gap-y-3
        rounded-3xl
        border border-black/5
        bg-[#e6e0da]
        px-4 py-4 md:px-8
        shadow-[0_5px_18px_rgba(16,12,13,0.12)]
      "
      >
        {trustItems.map((item, index) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              data-reveal="fade-up"
              data-reveal-delay={index}
              className={`
                flex items-center justify-center
                gap-2 md:gap-4
                min-h-12
                px-2 md:px-4
                ${index % 2 === 0 ? "border-r border-forest/30 md:border-r" : ""}
                ${index < 2 ? "md:border-r border-b md:border-b-0 border-forest/20" : ""}
                ${index === 3 ? "md:border-r-0" : ""}
              `}
            >
              <Icon
                size={32}
                strokeWidth={2.4}
                className="shrink-0 text-forest"
              />

              <div className="flex flex-col text-[10px] sm:text-xs md:text-[13px] font-semibold leading-relaxed text-charcoal">
                <span>{item.title}</span>
                <span>{item.subtitle}</span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
