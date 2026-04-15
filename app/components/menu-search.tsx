"use client";

type MenuSearchProps = {
  value: string;
  onChange: (value: string) => void;
};

export default function MenuSearch({ value, onChange }: MenuSearchProps) {
  return (
    <div className="relative mx-auto w-full max-w-xl">
      <div className="pointer-events-none absolute inset-y-0 left-4 flex items-center">
        <svg
          className="size-5 text-[var(--dough)] opacity-60"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.35-4.35" />
        </svg>
      </div>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search menu items..."
        className="w-full rounded-full border border-[var(--masala-gold)]/40 bg-[#fff7ea] py-3 pl-12 pr-12 text-sm text-[var(--foreground)] shadow-[0_2px_12px_rgba(191,115,55,0.08)] outline-none transition-all duration-200 placeholder:text-[var(--dough)]/50 focus:border-[var(--masala-gold)] focus:shadow-[0_4px_20px_rgba(191,115,55,0.15)]"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange("")}
          className="absolute inset-y-0 right-4 flex items-center text-[var(--dough)] opacity-50 transition-opacity hover:opacity-100"
          aria-label="Clear search"
        >
          <svg
            className="size-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
          >
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>
      )}
    </div>
  );
}
