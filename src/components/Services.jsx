import { Settings, Signal, Tv, Wrench } from "lucide-react";
import ServiceCard from "./ServiceCard";

const services = [
  {
    icon: Wrench,
    image: "/images/t1.jfif",
    title: "Satellite Dish Installation",
    description:
      "Professional rooftop dish mounting, positioning and alignment.",
  },
  {
    icon: Settings,
    image: "/images/t2.jpg",
    title: "Frequency Configuration",
    description: "Satellite frequency, transponder and channel configuration.",
  },
  {
    icon: Tv,
    image: "/images/t3.jfif",
    title: "TV & Receiver Setup",
    description:
      "Television connection, receiver configuration and channel setup.",
  },
  {
    icon: Signal,
    image: "/images/t4.webp",
    title: "Signal Troubleshooting",
    description:
      "Diagnosing weak signals, lost channels and reception problems.",
  },
];

export default function Services({ onBook }) {
  return (
    <section id="services" className="bg-[#F7EFE6] pb-16 pt-10 md:pb-24">
      <div className="container">
        {/* Heading */}
        <div className="text-center">
          <div className="flex items-center justify-center gap-4">
            <span className="hidden h-px flex-1 bg-[#C4622D] sm:block" />
            <span className="font-heading text-sm font-bold uppercase tracking-wide text-[#C4622D]">
              Our Services
            </span>
            <span className="hidden h-px flex-1 bg-[#C4622D] sm:block" />
          </div>

          <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-charcoal sm:text-[34px]">
            Technical Services, Done Right.
          </h2>
        </div>

        {/* Cards */}
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <ServiceCard key={service.title} {...service} onBook={onBook} />
          ))}
        </div>
      </div>
    </section>
  );
}
