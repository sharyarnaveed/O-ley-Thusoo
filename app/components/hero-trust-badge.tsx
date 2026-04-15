type HeroTrustBadgeProps = {
  rating?: string;
  reviewCount?: string;
  label?: string;
  className?: string;
};

function StarRow() {
  return (
    <span className="flex gap-0.5 text-amber-300" aria-hidden>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} className="size-3.5 shrink-0 drop-shadow-sm" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2.5 14.8 9h7.4l-6 4.6 2.3 7.1L12 17.9 5.5 20.7 7.8 13.6 1.8 9h7.4L12 2.5Z" />
        </svg>
      ))}
    </span>
  );
}

export function HeroTrustBadge({
  rating = "4.9",
  reviewCount = "2.4k+ reviews",
  label = "Trusted by customers",
  className = "",
}: HeroTrustBadgeProps) {
  return (
    <div
      className={`inline-flex max-w-full flex-wrap items-center gap-2.5 rounded-full border border-white/25 bg-white/12 px-3.5 py-2 shadow-[0_10px_28px_rgba(6,5,4,0.34),inset_0_1px_0_rgba(255,255,255,0.22)] backdrop-blur-lg transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-0.5 hover:border-white/35 hover:shadow-[0_14px_34px_rgba(6,5,4,0.38)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:gap-3 sm:px-4 ${className}`}
    >
      <StarRow />
      <span className="h-4 w-px shrink-0 bg-white/35" aria-hidden />
      <p className="m-0 min-w-0 text-left text-[0.7rem] font-semibold leading-tight tracking-wide text-white sm:text-[0.72rem]">
        <span className="block text-[0.95rem] font-bold tabular-nums text-white sm:text-[1rem]">{rating}</span>
        <span className="mt-0.5 block text-[0.62rem] font-medium uppercase tracking-[0.14em] text-white/75 sm:text-[0.64rem]">
          {label}
        </span>
        <span className="mt-0.5 block text-[0.65rem] font-normal text-white/65">{reviewCount}</span>
      </p>
    </div>
  );
}
