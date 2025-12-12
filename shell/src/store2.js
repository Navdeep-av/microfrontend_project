import { create } from "zustand";

export const useStoreV2 = create((set, get) => ({
  cart: [],

  addToCart: (product) => {
    set((state) => {
      const existingCartItem = state.cart.find(
        (item) => item.id === product.id
      );
      if (existingCartItem) {
        return {
          cart: state.cart.map((item) =>
            item.id === product.id ? { ...item, qty: item.qty + 1 } : item
          ),
        };
      }
      return {
        cart: [...state.cart, { ...product, qty: 1 }],
      };
    });
  },

  removeFromCart: (productID) => {
    set((state) => ({
      cart: state.cart.filter((item) => item.id !== productID),
    }));
  },

  updateFromCart: (productId, qty) => {
    set((state) => ({
      cart: state.cart.map((item) =>
        item.id === productId ? { ...item, qty } : item
      ),
    }));
  },

  clearCart: () => set((state) => ({ cart: [] })),
}));
