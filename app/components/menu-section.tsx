"use client";

import { useState, useMemo, useRef, useCallback, useEffect } from "react";
import MenuSearch from "./menu-search";
import CategoryNav from "./category-nav";
import MenuCard from "./menu-card";
import ItemDetailModal from "./item-detail-modal";
import type { MenuCategory, MenuItemData, MenuData } from "../lib/menu-types";

type MenuSectionProps = {
  data: MenuData;
  onAddToCart: (
    item: MenuItemData,
    quantity: number,
    sizeIndex?: number,
    categoryName?: string,
  ) => void;
};

export default function MenuSection({ data, onAddToCart }: MenuSectionProps) {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState(data.categories[0]?.name ?? "");
  const [selectedItem, setSelectedItem] = useState<{
    item: MenuItemData;
    categoryName: string;
  } | null>(null);

  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});
  const stickyRef = useRef<HTMLDivElement>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);

  const categoryNames = useMemo(
    () => data.categories.map((c) => c.name),
    [data.categories],
  );

  const filteredCategories = useMemo(() => {
    if (!search.trim()) return data.categories;

    const q = search.toLowerCase().trim();
    const result: MenuCategory[] = [];

    for (const cat of data.categories) {
      if (cat.name.toLowerCase().includes(q)) {
        result.push(cat);
        continue;
      }
      const matchedItems = cat.items.filter((item) =>
        item.name.toLowerCase().includes(q),
      );
      if (matchedItems.length > 0) {
        result.push({ ...cat, items: matchedItems });
      }
    }

    return result;
  }, [data.categories, search]);

  const setSectionRef = useCallback(
    (name: string) => (el: HTMLElement | null) => {
      sectionRefs.current[name] = el;
    },
    [],
  );

  useEffect(() => {
    if (search.trim()) return;

    observerRef.current?.disconnect();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const name = entry.target.getAttribute("data-category");
            if (name) setActiveCategory(name);
          }
        }
      },
      { rootMargin: "-30% 0px -60% 0px", threshold: 0 },
    );

    observerRef.current = observer;

    for (const el of Object.values(sectionRefs.current)) {
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, [filteredCategories, search]);

  const handleCategoryClick = (name: string) => {
    setActiveCategory(name);
    setSearch("");

    requestAnimationFrame(() => {
      const el = sectionRefs.current[name];
      if (el) {
        const stickyHeight = stickyRef.current?.offsetHeight ?? 0;
        const navOffset = 90 + stickyHeight + 16;
        const top = el.getBoundingClientRect().top + window.scrollY - navOffset;
        window.scrollTo({ top, behavior: "smooth" });
      }
    });
  };

  return (
    <section className="relative pb-16 pt-6" id="full-menu">
      <div className="site-container">
        <div className="mb-6 text-center">
          <p className="text-[0.73rem] font-semibold uppercase tracking-[0.13em] text-[var(--masala-gold)]">
            Full Menu
          </p>
          <h2 className="mx-auto mt-1 max-w-[20ch] font-[var(--font-display)] text-[clamp(1.7rem,4vw,3rem)] font-bold leading-[1.1] text-[var(--cream)]">
            Browse our complete selection
          </h2>
        </div>

        <MenuSearch value={search} onChange={setSearch} />

        <div
          ref={stickyRef}
          className="sticky top-[calc(var(--headline-height)+var(--nav-height))] z-30 -mx-1 bg-[var(--background)]/95 px-1 pb-3 pt-4 backdrop-blur-md"
        >
          <CategoryNav
            categories={categoryNames}
            activeCategory={activeCategory}
            onSelect={handleCategoryClick}
          />
        </div>

        {filteredCategories.length === 0 && (
          <div className="py-20 text-center">
            <p className="text-lg text-[var(--dough)]">
              No items found for &ldquo;{search}&rdquo;
            </p>
            <button
              type="button"
              onClick={() => setSearch("")}
              className="mt-3 text-sm font-semibold text-[var(--sizzle-orange)] underline underline-offset-4"
            >
              Clear search
            </button>
          </div>
        )}

        <div className="mt-4 space-y-10">
          {filteredCategories.map((cat) => (
            <div
              key={cat.name}
              ref={setSectionRef(cat.name)}
              data-category={cat.name}
            >
              <div className="mb-4 flex items-center gap-3">
                <h3 className="text-lg font-bold text-[var(--cream)] sm:text-xl">
                  {cat.name}
                </h3>
                <div className="h-px flex-1 bg-[var(--masala-gold)]/20" />
                <span className="text-[0.7rem] font-medium text-[var(--dough)]">
                  {cat.items.length} {cat.items.length === 1 ? "item" : "items"}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
                {cat.items.map((item) => (
                  <MenuCard
                    key={item.name}
                    item={item}
                    categoryName={cat.name}
                    onSelect={() =>
                      setSelectedItem({ item, categoryName: cat.name })
                    }
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <ItemDetailModal
        item={selectedItem?.item ?? null}
        categoryName={selectedItem?.categoryName ?? ""}
        onClose={() => setSelectedItem(null)}
        onAddToCart={onAddToCart}
      />
    </section>
  );
}
