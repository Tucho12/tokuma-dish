import { ArrowRight, Phone } from "lucide-react";
import { PHONE_LINK } from "../data/contact";

export default function CallToAction({ onBook }) {
  return (
    <section className="bg-[#F7EFE6] pb-10 md:pb-14">
      <div className="container">
        <div className="relative isolate overflow-hidden rounded-[22px] bg-forest shadow-[0_10px_30px_rgba(16,12,13,0.18)]">
          {/* Background photo, with a light fade into the green */}
          <div
            aria-hidden="true"
            className="absolute inset-y-0 left-0 -z-10 w-full lg:w-[38%]"
          >
            <img
              src="/images/cta-dish.png"
              alt=""
              className="h-full w-full object-cover"
            />
            <div
              className="
      absolute inset-0
      bg-forest/55
      lg:bg-[linear-gradient(90deg,transparent_0%,transparent_55%,rgba(1,51,40,0.7)_85%,var(--color-forest)_100%)]
    "
            />
          </div>

          {/* Content */}
          <div
            className="
              relative flex flex-col items-center gap-6
              px-6 py-8 text-center
              lg:flex-row lg:justify-between lg:gap-8
              lg:py-9 lg:pl-[30%] lg:pr-8 lg:text-left
            "
          >
            <div>
              <h2 className="font-heading text-2xl font-bold leading-tight text-cream lg:text-[26px]">
                Need Help with Your Satellite Dish?
              </h2>
              <p className="mt-1.5 text-sm text-cream/90">
                Let TOKUMA DISH bring reliable television connectivity to your
                home.
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-3">
              <button className="btn btn-copper" onClick={onBook}>
                <span>Book a Technician</span>
                <ArrowRight size={16} />
              </button>

              <a href={PHONE_LINK} className="btn btn-outline">
                <Phone size={18} />
                <span>Call Now</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
