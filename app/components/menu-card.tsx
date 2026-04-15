"use client";

import { useState } from "react";
import Image from "next/image";
import {
  type MenuItemData,
  formatPrice,
  getCategoryImage,
  isPopular,
} from "../lib/menu-types";

type MenuCardProps = {
  item: MenuItemData;
  categoryName: string;
  onSelect: () => void;
};

export default function MenuCard({ item, categoryName, onSelect }: MenuCardProps) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const popular = isPopular(item.name);

  return (
    <article
      onClick={onSelect}
      className="group relative cursor-pointer overflow-hidden rounded-2xl border border-[var(--masala-gold)]/30 bg-[#ffe7c7] transition-all duration-300 hover:-translate-y-1.5 hover:border-[var(--masala-gold)]/60 hover:shadow-[0_16px_40px_rgba(191,115,55,0.2)]"
    >
      {popular && (
        <div className="absolute left-3 top-3 z-10 rounded-full bg-[var(--flame-red)] px-2.5 py-0.5 text-[0.65rem] font-bold uppercase tracking-wider text-white shadow-md">
          Popular
        </div>
      )}

      <div className="relative aspect-[4/3] overflow-hidden bg-[#f5dfc4]">
        {!imageLoaded && (
          <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-[#f5dfc4] via-[#ffe7c7] to-[#f5dfc4]" />
        )}
        <Image
          src={getCategoryImage(categoryName)}
          alt={item.name}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className={[
            "object-cover transition-transform duration-500 group-hover:scale-110",
            imageLoaded ? "opacity-100" : "opacity-0",
          ].join(" ")}
          loading="lazy"
          onLoad={() => setImageLoaded(true)}
        />
      </div>

      <div className="p-3 sm:p-4">
        <h3 className="text-[0.9rem] font-bold leading-tight text-[var(--cream)] sm:text-base">
          {item.name}
        </h3>

        <div className="mt-2 flex items-center justify-between gap-2">
          <span className="text-sm font-bold text-[var(--sizzle-orange)]">
            {formatPrice(item.price)}
            {Array.isArray(item.price) && (
              <span className="ml-0.5 text-[0.65rem] font-normal text-[var(--dough)]">
                +
              </span>
            )}
          </span>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelect();
            }}
            className="grid size-8 place-items-center rounded-full border border-[var(--masala-gold)]/40 bg-[var(--sizzle-orange)] text-white shadow-sm transition-all duration-200 hover:scale-110 hover:shadow-[0_4px_12px_rgba(232,98,26,0.35)] active:scale-95"
            aria-label={`Add ${item.name}`}
          >
            <svg className="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <path d="M12 5v14M5 12h14" />
            </svg>
          </button>
        </div>
      </div>
    </article>
  );
}
