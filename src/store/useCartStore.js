import { create } from "zustand";

export const useCartStore = create((set, get) => ({
  cart: null,
  isMiniCartOpen: false,
  isLoading: false,

  openMiniCart: () => set({ isMiniCartOpen: true }),
  closeMiniCart: () => set({ isMiniCartOpen: false }),

  // Computed totals
  getCartTotal: () => {
    const { cart } = get();
    if (!cart || !cart.items) return 0;
    return cart.items.reduce((total, item) => {
      const price = item.product.salePrice || item.product.price;
      return total + price * item.quantity;
    }, 0);
  },

  getCartCount: () => {
    const { cart } = get();
    if (!cart || !cart.items) return 0;
    return cart.items.reduce((count, item) => count + item.quantity, 0);
  },

  // API Actions
  fetchCart: async () => {
    set({ isLoading: true });
    try {
      const res = await fetch("/api/cart");
      const data = await res.json();
      if (data.success) {
        set({ cart: data.cart });
      }
    } catch (error) {
      console.error("Failed to fetch cart", error);
    } finally {
      set({ isLoading: false });
    }
  },

  addToCart: async (productId, quantity = 1) => {
    set({ isLoading: true });
    try {
      const res = await fetch("/api/cart", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId, quantity })
      });
      const data = await res.json();
      if (data.success) {
        set({ cart: data.cart, isMiniCartOpen: true });
        return { success: true };
      }
      return { success: false, error: data.error };
    } catch (error) {
      console.error("Failed to add to cart", error);
      return { success: false, error: "Network error" };
    } finally {
      set({ isLoading: false });
    }
  },

  updateQuantity: async (cartItemId, quantity) => {
    set({ isLoading: true });
    try {
      const res = await fetch("/api/cart", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ cartItemId, quantity })
      });
      const data = await res.json();
      if (data.success) {
        set({ cart: data.cart });
        return { success: true };
      }
      return { success: false, error: data.error };
    } catch (error) {
      console.error("Failed to update cart", error);
      return { success: false, error: "Network error" };
    } finally {
      set({ isLoading: false });
    }
  },

  removeFromCart: async (cartItemId) => {
    set({ isLoading: true });
    try {
      const res = await fetch(`/api/cart?itemId=${cartItemId}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (data.success) {
        set({ cart: data.cart });
      }
    } catch (error) {
      console.error("Failed to remove from cart", error);
    } finally {
      set({ isLoading: false });
    }
  },

  clearCart: async () => {
    set({ isLoading: true });
    try {
      const res = await fetch(`/api/cart?clear=true`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (data.success) {
        set({ cart: data.cart });
      }
    } catch (error) {
      console.error("Failed to clear cart", error);
    } finally {
      set({ isLoading: false });
    }
  }
}));
