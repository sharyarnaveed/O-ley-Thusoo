export type CartEntry = {
  name: string;
  categoryName: string;
  price: number;
  sizeLabel?: string;
  quantity: number;
};

export const CART_STORAGE_KEY = "oley-cart";
