import { MapPin } from "lucide-react";

export default function About() {
  return (
    <section
      id="about"
      className="relative isolate overflow-hidden bg-[#F7EFE6] py-12 sm:py-16 md:py-20 lg:py-24"
    >
      {/* Decorative satellite watermark: child of the section, pinned to the far right */}
      <img
        src="/images/Tokumadish.png"
        alt=""
        aria-hidden="true"
        className="
          pointer-events-none absolute right-0 bottom-2 z-0 w-32 opacity-[0.4]
          sm:w-40 sm:opacity-[0.36]
          md:bottom-auto md:top-1/2 md:-translate-y-1/2 md:w-52
          lg:right-6 lg:w-64 lg:opacity-[0.32]
        "
      />

      <div className="container relative z-10">
        <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-8 sm:gap-10 md:grid-cols-2 md:gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14 xl:gap-16">
          {/* LEFT: Image */}
          <div className="relative mx-auto w-full max-w-135">
            {/* Copper accent peeking out at the top-left */}
            <div
              aria-hidden="true"
              className="
                absolute -left-2 -top-2
                h-[72%] w-[56%]
                rounded-tl-[56px] rounded-bl-[28px]
                bg-copper
                sm:-left-3 sm:-top-3 sm:rounded-tl-[70px] sm:rounded-bl-[30px]
              "
            />

            <div
              className="
                relative
                aspect-4/3 sm:aspect-16/10
                overflow-hidden
                rounded-[28px] shadow-[0_16px_40px_rgba(16,12,13,0.14)]
                sm:rounded-[36px]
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
          <div className="relative mx-auto w-full max-w-110 md:mx-0">
            {/* Section label */}
            <div className="mb-3 flex items-center gap-3 sm:gap-4">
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

              <span className="h-px min-w-8 flex-1 bg-[#C4622D] sm:max-w-24" />
            </div>

            {/* Heading */}
            <h2
              className="
                mb-4 sm:mb-5
                font-heading
                text-[clamp(1.75rem,3.8vw,2.125rem)] font-bold
                leading-[1.15]
                tracking-tight
                text-charcoal
              "
            >
              Unity in Service.
              <br className="hidden sm:block" />
              Connected by Trust.
            </h2>

            {/* Description */}
            <p className="text-[14px] leading-7 text-charcoal/90 sm:text-[15px]">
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
