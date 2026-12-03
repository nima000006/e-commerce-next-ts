import type { Product } from "@/app/models/productsModel";
import { fetchData } from "../../api/apiUtils";
import { getProducts } from "../../api/api";

const CART_KEY = "perfume-demo-cart";

export const fetchProducts = () => fetchData(getProducts);

export const fetchCartItems = async (): Promise<Product[]> => {
  const saved = window.localStorage.getItem(CART_KEY);
  if (!saved) return [];
  try {
    const items: unknown = JSON.parse(saved);
    return Array.isArray(items) ? items : [];
  } catch {
    return [];
  }
};

const saveCart = (items: Product[]) =>
  window.localStorage.setItem(CART_KEY, JSON.stringify(items));

export const addToCart = async (item: Product) => {
  const items = await fetchCartItems();
  saveCart([...items, item]);
  return item;
};

export const removeFromCart = async (id: number) => {
  const items = await fetchCartItems();
  const index = items.findIndex((item) => String(item.id) === String(id));
  if (index >= 0) saveCart(items.filter((_, position) => position !== index));
};

export const removeAllFromCart = async (id: number) =>
  saveCart((await fetchCartItems()).filter((item) => String(item.id) !== String(id)));
