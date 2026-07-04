import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useLikeStore = create(
  persist(
    (set, get) => ({
      likedProducts: [],
      toggleLike: (product) => {
        const liked = get().likedProducts;
        const exists = liked.find((p) => p.id === product.id);
        set({
          likedProducts: exists
            ? liked.filter((p) => p.id !== product.id)
            : [...liked, product],
        });
      },
    }),
    {
      name: "likes-storage",
    }
  )
);
