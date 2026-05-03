import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { WishlistStore, Product } from "@/types";

export const useWishlistStore = create<WishlistStore>()(
  persist(
    (set, get) => ({
      items: [],

      toggleFavorite: (product: Product) => {
        const items = get().items;
        const exists = items.find((i) => i.id === product.id);
        if (exists) {
          set({ items: items.filter((i) => i.id !== product.id) });
        } else {
          set({ items: [...items, product] });
        }
      },

      isFavorite: (id: number) => get().items.some((i) => i.id === id),
    }),
    { name: "tgid-wishlist" },
  ),
);
