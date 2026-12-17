import { create } from "zustand";
import { persist } from "zustand/middleware";

let autoCloseTimer = null;

const useCartStore = create(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      pendingProduct: null,
      orderPending: false,

      openCart: () => {
        if (autoCloseTimer) clearTimeout(autoCloseTimer);
        set({ isOpen: true });
      },

      closeCart: () => {
        if (autoCloseTimer) clearTimeout(autoCloseTimer);
        set({ isOpen: false });
      },

      pauseAutoClose: () => {
        if (autoCloseTimer) {
          clearTimeout(autoCloseTimer);
          autoCloseTimer = null;
        }
      },

      addItem: (product, openDrawer = true) => {
        set((state) => {
          const exist = state.items.find((item) => item.id === product.id);
          const updatedItems = exist
            ? state.items.map((item) =>
                item.id === product.id
                  ? { ...item, quantity: item.quantity + (product.quantity || 1) }
                  : item
              )
            : [...state.items, { ...product, quantity: product.quantity || 1 }];

          return {
            items: updatedItems,
            ...(openDrawer ? { isOpen: true } : {}),
          };
        });

        if (openDrawer) {
          if (autoCloseTimer) clearTimeout(autoCloseTimer);

          if (!get().orderPending) {
            autoCloseTimer = setTimeout(() => {
              if (!get().orderPending) {
                set({ isOpen: false });
              }
            }, 6000);
          }
        }
      },

      removeItem: (id) =>
        set((state) => ({
          items: state.items.filter((item) => item.id !== id),
        })),

      updateQuantity: (id, quantity) =>
        set((state) => ({
          items: state.items.map((item) =>
            item.id === id ? { ...item, quantity: Math.max(1, quantity) } : item
          ),
        })),

      clearCart: () => set({ items: [], orderPending: false }),

      setPendingProduct: (product) => set({ pendingProduct: product }),
      clearPendingProduct: () => set({ pendingProduct: null }),

      setOrderPending: (value) => {
        if (value && autoCloseTimer) {
          clearTimeout(autoCloseTimer);
          autoCloseTimer = null;
        }
        set({ orderPending: value });
      },
    }),
    {
      name: "paraplus-cart",
      partialize: (state) => ({ items: state.items }),
    }
  )
);

export default useCartStore;