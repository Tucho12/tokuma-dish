import { MapPin } from "lucide-react";

export default function About() {
  return (
    <section
      id="about"
      className="relative isolate overflow-hidden bg-[#F7EFE6] px-0 pt-16 pb-16 md:pt-14 md:pb-24"
    >
      {/* Decorative satellite watermark: child of the section, pinned to the far right */}
      <img
        src="/images/Tokumadish.png"
        alt=""
        aria-hidden="true"
        className="
    pointer-events-none
    absolute z-0
    -right-8 bottom-6
    w-40
    opacity-[0.10]
    sm:-right-10 sm:w-48
    md:bottom-auto md:top-14 md:w-56
    lg:right-10 lg:top-35
    lg:w-72 lg:opacity-[0.17]
  "
      />

      <div className="container relative z-10">
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-8 lg:w-[88%] lg:grid-cols-[1.3fr_1fr] lg:gap-14">
          {/* LEFT: Image */}
          <div className="relative mx-auto w-full max-w-135">
            {/* Copper accent peeking out at the top-left */}
            <div
              aria-hidden="true"
              className="
                absolute -left-3 -top-3
                h-[68%] w-[55%]
                rounded-tl-[70px] rounded-bl-[30px]
                bg-copper
              "
            />

            <div
              className="
                relative
                h-62.5 sm:h-77.5 lg:h-82.5
                overflow-hidden
                rounded-[40px]
              "
            >
              {/* Main image */}
              <img
                src="/images/about.webp"
                alt="Satellite dish installed on a home in Yabelo"
                className="h-full w-full object-cover object-center"
              />
            </div>
          </div>

          {/* RIGHT: About content */}
          <div className="relative max-w-110">
            {/* Section label */}
            <div className="mb-3 flex items-center gap-4">
              <span
                className="
                  whitespace-nowrap
                  font-heading
                  text-sm font-bold
                  uppercase
                  tracking-wide
                  text-[#C4622D]
                "
              >
                About Tokuma Dish
              </span>

              <span className="h-px w-16 bg-[#C4622D] sm:w-24" />
            </div>

            {/* Heading */}
            <h2
              className="
                mb-5
                font-heading
                text-3xl font-bold
                leading-[1.15]
                tracking-tight
                text-charcoal
                lg:text-[34px]
              "
            >
              Unity in Service.
              <br />
              Connected by Trust.
            </h2>

            {/* Description */}
            <p className="text-sm leading-[1.8] text-charcoal/90 sm:text-[15px]">
              TOKUMA DISH is a satellite television installation and technical
              service provider based in Yabelo, Borana, Oromia. We are committed
              to bringing reliable television connectivity and professional
              technical services directly to our customers.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
