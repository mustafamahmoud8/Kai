import { create } from "zustand";
import type { Order } from "@/lib/types";
import { persist } from "zustand/middleware";

interface OrderStore {
  orders: Order[];
  addOrder: (order: Order) => void;
  updateOrderStatus: (id: string, status: Order["status"]) => void;
  updateOrder: (id: string, updatedOrder: Order) => void;
  getOrdersByStatus: (status: Order["status"]) => Order[];
}

export const useOrderStore = create<OrderStore>()(
  persist(
    (set, get) => ({
      orders: [],

      addOrder: (order) => {
        set((state) => ({ orders: [order, ...state.orders] }));
      },

      updateOrderStatus: (id, status) => {
        set((state) => ({
          orders: state.orders.map((order) =>
            order._id === id ? { ...order, status } : order
          ),
        }));
      },

      // New action to replace an order with a completely new version
      updateOrder: (id, updatedOrder) => {
        set((state) => ({
          orders: state.orders.map((order) =>
            order._id === id ? updatedOrder : order
          ),
        }));
      },

      getOrdersByStatus: (status) => {
        return get().orders.filter((order) => order.status === status);
      },
    }),
    {
      name: "order-store",
      partialize: (state) => ({
        orders: state.orders,
      }),
    }
  )
);
