import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { UIStore } from "@/types";

export const useUIStore = create<UIStore>()(
  persist(
    (set, get) => ({
      isDark: true,

      toggleTheme: () => {
        const newDark = !get().isDark;
        set({ isDark: newDark });
        if (newDark) {
          document.documentElement.classList.add("dark");
        } else {
          document.documentElement.classList.remove("dark");
        }
      },
    }),
    { name: "tgid-theme" },
  ),
);
