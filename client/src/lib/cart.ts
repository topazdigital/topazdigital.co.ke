import { useEffect, useReducer } from "react";

export type CartItem = {
  id: number | string;
  slug: string;
  title: string;
  price: number;
  image_url?: string;
  qty: number;
};

export type LocalOrder = {
  ref: string;
  name: string;
  email: string;
  phone: string;
  items: { title: string; qty: number; price: number }[];
  total: number;
  totalUsd: number;
  status: string;
  createdAt: string;
  payment_method: string;
  notes?: string;
};

const CART_KEY = "topaz_cart";
const ORDERS_KEY = "topaz_orders";

function readCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((i) => i && i.slug && typeof i.price === "number") : [];
  } catch {
    return [];
  }
}

let items: CartItem[] = typeof window !== "undefined" ? readCart() : [];

function persist() {
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(items));
  } catch {
    // ignore storage errors
  }
  window.dispatchEvent(new Event("topaz-cart"));
}

export const cart = {
  items: () => items,
  add(item: Omit<CartItem, "qty">, qty = 1) {
    const existing = items.find((i) => i.slug === item.slug);
    if (existing) {
      items = items.map((i) => (i.slug === item.slug ? { ...i, qty: Math.min(i.qty + qty, 20) } : i));
    } else {
      items = [...items, { ...item, price: Number(item.price), qty: Math.min(Math.max(qty, 1), 20) }];
    }
    persist();
  },
  remove(slug: string) {
    items = items.filter((i) => i.slug !== slug);
    persist();
  },
  setQty(slug: string, qty: number) {
    items = items.map((i) => (i.slug === slug ? { ...i, qty: Math.min(Math.max(Math.round(qty), 1), 20) } : i));
    persist();
  },
  clear() {
    items = [];
    persist();
  },
  count: () => items.reduce((s, i) => s + i.qty, 0),
  total: () => items.reduce((s, i) => s + i.price * i.qty, 0),
};

export function useCart() {
  const [, force] = useReducer((x: number) => x + 1, 0);
  useEffect(() => {
    const refresh = () => {
      items = readCart();
      force();
    };
    window.addEventListener("topaz-cart", refresh);
    window.addEventListener("storage", refresh);
    return () => {
      window.removeEventListener("topaz-cart", refresh);
      window.removeEventListener("storage", refresh);
    };
  }, []);
  return {
    items,
    add: cart.add,
    remove: cart.remove,
    setQty: cart.setQty,
    clear: cart.clear,
    count: cart.count(),
    total: cart.total(),
  };
}

export function readLocalOrders(): LocalOrder[] {
  try {
    const raw = localStorage.getItem(ORDERS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveLocalOrder(order: LocalOrder) {
  const orders = readLocalOrders().filter((o) => o.ref !== order.ref);
  orders.unshift(order);
  try {
    localStorage.setItem(ORDERS_KEY, JSON.stringify(orders.slice(0, 30)));
  } catch {
    // ignore storage errors
  }
}
