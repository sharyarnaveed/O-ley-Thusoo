"use client";

import { useRef, useEffect } from "react";

type CategoryNavProps = {
  categories: string[];
  activeCategory: string;
  onSelect: (category: string) => void;
};

export default function CategoryNav({
  categories,
  activeCategory,
  onSelect,
}: CategoryNavProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (activeRef.current && scrollRef.current) {
      const container = scrollRef.current;
      const button = activeRef.current;
      const scrollLeft =
        button.offsetLeft - container.offsetWidth / 2 + button.offsetWidth / 2;
      container.scrollTo({ left: scrollLeft, behavior: "smooth" });
    }
  }, [activeCategory]);

  return (
    <div
      ref={scrollRef}
      className="hide-scrollbar flex gap-2 overflow-x-auto py-1 scroll-smooth"
    >
      {categories.map((cat) => {
        const isActive = cat === activeCategory;
        return (
          <button
            key={cat}
            ref={isActive ? activeRef : null}
            type="button"
            onClick={() => onSelect(cat)}
            className={[
              "shrink-0 whitespace-nowrap rounded-full border px-4 py-2 text-[0.8rem] font-semibold tracking-wide transition-all duration-250",
              isActive
                ? "border-[var(--sizzle-orange)] bg-[var(--sizzle-orange)] text-white shadow-[0_4px_16px_rgba(232,98,26,0.3)]"
                : "border-[var(--masala-gold)]/40 bg-[#fff7ea] text-[var(--dough)] hover:border-[var(--masala-gold)] hover:bg-[#ffe8c7]",
            ].join(" ")}
          >
            {cat}
          </button>
        );
      })}
    </div>
  );
}
