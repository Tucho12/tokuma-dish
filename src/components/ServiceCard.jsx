import { ArrowRight } from "lucide-react";

export default function ServiceCard({
  icon: Icon,
  image,
  title,
  description,
  onBook,
}) {
  return (
    <article className="flex h-full flex-col">
      {/* Photo */}
      <div className="h-28 overflow-hidden rounded-t-[22px]">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover object-center"
        />
      </div>

      {/* Body overlaps the photo slightly */}
      <div
        className="
          relative -mt-5 flex flex-1 flex-col items-center
          rounded-[22px] bg-[#FBF6EE]
          px-5 pb-5 pt-9 text-center
          shadow-[0_8px_24px_rgba(16,12,13,0.10)]
        "
      >
        {/* Icon badge on the join */}
        <span
          className="
            absolute -top-5 left-1/2 grid size-10 -translate-x-1/2
            place-items-center rounded-full
            bg-forest text-cream
            ring-[3px] ring-[#FBF6EE]
          "
        >
          <Icon size={19} strokeWidth={2.2} />
        </span>

        <h3 className="font-body text-[15px] font-bold leading-snug text-charcoal">
          {title}
        </h3>

        <p className="mt-2 max-w-57.5 text-[13px] leading-[1.55] text-charcoal/85">
          {description}
        </p>

        <button
          type="button"
          onClick={onBook}
          className="
            mt-auto inline-flex items-center gap-1.5 pt-4
            text-[13px] font-bold text-[#C4622D]
            transition-colors hover:text-forest
          "
        >
          Book This Service
          <ArrowRight size={15} />
        </button>
      </div>
    </article>
  );
}
