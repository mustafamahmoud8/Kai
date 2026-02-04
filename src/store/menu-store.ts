import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { MenuItem } from "@/lib/types";

interface MenuStore {
  items: MenuItem[];
  setItems: (items: MenuItem[]) => void;
  addItem: (item: Omit<MenuItem, "id">) => void;
  updateItem: (id: string, updates: Partial<MenuItem>) => void;
  deleteItem: (id: string) => void;
  toggleAvailability: (id: string) => void;
  getItemsByCategory: (category: MenuItem["category"]) => MenuItem[];
}

export const useMenuStore = create<MenuStore>()(
  persist(
    (set, get) => ({
      items: [],

      setItems: (items) => {
        set(() => ({ items: items }));
      },
      addItem: (item) => {
        const newItem: MenuItem = {
          ...item,
        };
        set((state) => ({ items: [...state.items, newItem] }));
      },

      updateItem: (id, updates) => {
        set((state) => ({
          items: state.items.map((item) =>
            item._id === id ? { ...item, ...updates } : item
          ),
        }));
      },

      deleteItem: (id) => {
        set((state) => ({
          items: state.items.filter((item) => item._id !== id),
        }));
      },

      toggleAvailability: (id) => {
        set((state) => ({
          items: state.items.map((item) =>
            item._id === id ? { ...item, available: !item.available } : item
          ),
        }));
      },

      getItemsByCategory: (category) => {
        return get().items.filter((item) => item.category === category);
      },
    }),
    {
      name: "menu-store",
      partialize: (state) => ({
        items: state.items,
      }),
    }
  )
);
