export type MenuItemData = {
  name: string;
  price: number | number[];
  description?: string;
};

export type MenuCategory = {
  name: string;
  items: MenuItemData[];
};

export type MenuData = {
  categories: MenuCategory[];
};

const POPULAR_ITEMS = new Set([
  "Super Supreme",
  "Crown Crust",
  "Zinger",
  "Nashville",
  "Loaded Fries Burger",
  "Spicy Honey Wings (6 pcs)",
  "Pizza Fries",
  "Molten Lava with Ice Cream",
  "Malai Boti (12pc)",
  "Dahi Bhallay",
]);

export function isPopular(name: string): boolean {
  return POPULAR_ITEMS.has(name);
}

const PEXELS_CATEGORY_IMAGES: Record<string, string> = {
  Pizza:
    "https://images.pexels.com/photos/905847/pexels-photo-905847.jpeg?auto=compress&cs=tinysrgb&w=600",
  Wraps:
    "https://images.pexels.com/photos/461198/pexels-photo-461198.jpeg?auto=compress&cs=tinysrgb&w=600",
  Burgers:
    "https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg?auto=compress&cs=tinysrgb&w=600",
  Wings:
    "https://images.pexels.com/photos/60616/fried-chicken-chicken-fried-crunchy-60616.jpeg?auto=compress&cs=tinysrgb&w=600",
  Pasta:
    "https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg?auto=compress&cs=tinysrgb&w=600",
  Sandwiches:
    "https://images.pexels.com/photos/1603901/pexels-photo-1603901.jpeg?auto=compress&cs=tinysrgb&w=600",
  Fries:
    "https://images.pexels.com/photos/1583884/pexels-photo-1583884.jpeg?auto=compress&cs=tinysrgb&w=600",
  Steaks:
    "https://images.pexels.com/photos/3535383/pexels-photo-3535383.jpeg?auto=compress&cs=tinysrgb&w=600",
  Extras:
    "https://images.pexels.com/photos/5836362/pexels-photo-5836362.jpeg?auto=compress&cs=tinysrgb&w=600",
  "Starters & Soups":
    "https://images.pexels.com/photos/539451/pexels-photo-539451.jpeg?auto=compress&cs=tinysrgb&w=600",
  "Side Orders":
    "https://images.pexels.com/photos/6941010/pexels-photo-6941010.jpeg?auto=compress&cs=tinysrgb&w=600",
  Desserts:
    "https://images.pexels.com/photos/45202/brownie-dessert-cake-sweet-45202.jpeg?auto=compress&cs=tinysrgb&w=600",
  BBQ:
    "https://images.pexels.com/photos/8477298/pexels-photo-8477298.jpeg?auto=compress&cs=tinysrgb&w=600",
  Chaat:
    "https://images.pexels.com/photos/2338407/pexels-photo-2338407.jpeg?auto=compress&cs=tinysrgb&w=600",
  "Gol Gapay":
    "https://images.pexels.com/photos/5410400/pexels-photo-5410400.jpeg?auto=compress&cs=tinysrgb&w=600",
};

export function getCategoryImage(categoryName: string): string {
  return (
    PEXELS_CATEGORY_IMAGES[categoryName] ||
    "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=600"
  );
}

export function formatPrice(price: number | number[]): string {
  if (Array.isArray(price)) {
    return `PKR ${price[0].toLocaleString()}`;
  }
  return `PKR ${price.toLocaleString()}`;
}

export function formatPriceRange(price: number | number[]): string {
  if (Array.isArray(price)) {
    return price.map((p) => `PKR ${p.toLocaleString()}`).join(" / ");
  }
  return `PKR ${price.toLocaleString()}`;
}

export function getStartingPrice(price: number | number[]): number {
  if (Array.isArray(price)) return price[0];
  return price;
}

export const PIZZA_SIZES = ["Small", "Medium", "Large"] as const;
