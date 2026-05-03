import { createSlice } from '@reduxjs/toolkit';

const storedCart = localStorage.getItem('cart');

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: storedCart ? JSON.parse(storedCart) : [],
  },
  reducers: {
    addToCart(state, action) {
      const existing = state.items.find((i) => i._id === action.payload._id);
      if (existing) {
        existing.quantity += 1;
      } else {
        state.items.push({ ...action.payload, quantity: 1 });
      }
      localStorage.setItem('cart', JSON.stringify(state.items));
    },
    removeFromCart(state, action) {
      state.items = state.items.filter((i) => i._id !== action.payload);
      localStorage.setItem('cart', JSON.stringify(state.items));
    },
    updateQuantity(state, action) {
      const item = state.items.find((i) => i._id === action.payload.id);
      if (item) {
        item.quantity = Math.max(1, action.payload.quantity);
        localStorage.setItem('cart', JSON.stringify(state.items));
      }
    },
    clearCart(state) {
      state.items = [];
      localStorage.removeItem('cart');
    },
  },
});

export const { addToCart, removeFromCart, updateQuantity, clearCart } = cartSlice.actions;
export const selectCartTotal = (state) => state.cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
export const selectCartCount = (state) => state.cart.items.reduce((sum, item) => sum + item.quantity, 0);
export default cartSlice.reducer;
