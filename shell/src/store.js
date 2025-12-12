import { create } from "zustand";

export const useStore = create((set, get) => ({
  // ============ CART STATE ============
  cart: [],

  addToCart: (product) =>
    set((state) => {
      const existingItem = state.cart.find((item) => item.id === product.id);
      if (existingItem) {
        return {
          cart: state.cart.map((item) =>
            item.id === product.id ? { ...item, qty: item.qty + 1 } : item
          ),
        };
      }
      return {
        cart: [...state.cart, { ...product, qty: 1 }],
      };
    }),

  removeFromCart: (productId) =>
    set((state) => ({
      cart: state.cart.filter((item) => item.id !== productId),
    })),

  updateCartQty: (productId, qty) =>
    set((state) => ({
      cart: state.cart
        .map((item) => (item.id === productId ? { ...item, qty } : item))
        .filter((item) => item.qty > 0),
    })),

  clearCart: () => set({ cart: [] }),

  // ============ WISHLIST STATE ============
  wishlist: [],

  addToWishlist: (product) =>
    set((state) => {
      const exists = state.wishlist.find((item) => item.id === product.id);
      if (exists) return { wishlist: state.wishlist };
      return {
        wishlist: [...state.wishlist, product],
      };
    }),

  removeFromWishlist: (productId) =>
    set((state) => ({
      wishlist: state.wishlist.filter((item) => item.id !== productId),
    })),

  // ============ PRODUCTS STATE ============
  products: [
    { id: 1, name: "iPhone 15", price: 999, category: "phones" },
    { id: 2, name: "MacBook Pro", price: 1999, category: "laptops" },
    { id: 3, name: "iPad Air", price: 599, category: "tablets" },
    { id: 4, name: "Apple Watch", price: 399, category: "watches" },
    { id: 5, name: "AirPods Pro", price: 249, category: "audio" },
  ],

  // ============ SEARCH & FILTER STATE ============
  searchQuery: "",
  selectedCategory: "all",

  setSearchQuery: (query) => set({ searchQuery: query }),
  setCategory: (category) => set({ selectedCategory: category }),

  // ============ USER STATE ============
  user: null,

  setUser: (userData) => set({ user: userData }),
  clearUser: () => set({ user: null }),

  // ============ COMPUTED VALUES ============
  getCartTotal: () => {
    const state = get();
    return state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  },

  getCartCount: () => {
    const state = get();
    return state.cart.reduce((count, item) => count + item.qty, 0);
  },

  getFilteredProducts: () => {
    const state = get();
    return state.products.filter((p) => {
      const matchSearch = p.name
        .toLowerCase()
        .includes(state.searchQuery.toLowerCase());
      const matchCategory =
        state.selectedCategory === "all" ||
        p.category === state.selectedCategory;
      return matchSearch && matchCategory;
    });
  },
}));
