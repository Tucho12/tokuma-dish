import { ArrowRight } from "lucide-react";

export default function ServiceCard({
  icon: Icon,
  image,
  title,
  description,
  onBook,
}) {
  return (
    <article
      className="
        group flex h-full min-w-0 flex-col overflow-hidden rounded-3xl
        bg-[#FBF6EE] shadow-[0_8px_24px_rgba(16,12,13,0.10)]
        ring-1 ring-forest/10
        transition-[transform,box-shadow] duration-300 ease-out
        hover:-translate-y-1.5 hover:shadow-[0_18px_38px_rgba(16,12,13,0.18)]
      "
    >
      <div className="relative aspect-16/10 overflow-hidden">
        <img
          src={image}
          alt={title}
          className="
            h-full w-full object-cover object-center
            transition-transform duration-700 ease-out
            group-hover:scale-110 motion-reduce:transition-none
          "
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-linear-to-t from-forest/30 via-transparent to-transparent"
        />
      </div>

      <div
        className="
          relative -mt-5 flex flex-1 flex-col items-center
          rounded-t-[22px] bg-[#FBF6EE]
          px-4 pb-5 pt-9 text-center sm:px-5
        "
      >
        <span
          className="
            absolute -top-5 left-1/2 grid size-11 -translate-x-1/2
            place-items-center rounded-full
            bg-forest text-cream shadow-[0_4px_12px_rgba(1,51,40,0.22)]
            ring-4 ring-[#FBF6EE]
          "
        >
          <Icon size={20} strokeWidth={2.1} />
        </span>

        <h3 className="font-body text-[15px] font-bold leading-snug text-charcoal sm:text-base">
          {title}
        </h3>

        <p className="mt-2 max-w-57.5 flex-1 text-[13px] leading-relaxed text-charcoal/85">
          {description}
        </p>

        <button
          type="button"
          onClick={onBook}
          className="
            mt-5 inline-flex min-h-10 items-center gap-2 rounded-full
            bg-forest px-4 py-2 text-[12px] font-bold text-cream
            transition-colors duration-200 hover:bg-[#024b3a] focus-visible:outline-2
            focus-visible:outline-offset-2 focus-visible:outline-copper
          "
        >
          Book This Service
          <ArrowRight
            size={15}
            className="transition-transform duration-200 group-hover:translate-x-1"
          />
        </button>
      </div>
    </article>
  );
}
