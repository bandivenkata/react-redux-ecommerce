import { createSlice } from '@reduxjs/toolkit';

const cartSlice = createSlice({
  name: 'cart',
  initialState: { items: [], totalQuantity: 0, totalPrice: 0 },
  reducers: {
    addToCart(state, action) {
      const existing = state.items.find(i => i.id === action.payload.id);
      if (existing) {
        existing.quantity += 1;
        existing.subtotal = existing.quantity * existing.price;
      } else {
        state.items.push({ ...action.payload, quantity: 1, subtotal: action.payload.price });
      }
      state.totalQuantity += 1;
      state.totalPrice = parseFloat(
        state.items.reduce((sum, i) => sum + i.subtotal, 0).toFixed(2)
      );
    },
    removeFromCart(state, action) {
      const item = state.items.find(i => i.id === action.payload);
      if (item) {
        state.totalQuantity -= item.quantity;
        state.totalPrice = parseFloat(
          (state.totalPrice - item.subtotal).toFixed(2)
        );
        state.items = state.items.filter(i => i.id !== action.payload);
      }
    },
    updateQuantity(state, action) {
      const { id, quantity } = action.payload;
      const item = state.items.find(i => i.id === id);
      if (item) {
        const diff = quantity - item.quantity;
        item.quantity = quantity;
        item.subtotal = parseFloat((item.price * quantity).toFixed(2));
        state.totalQuantity += diff;
        state.totalPrice = parseFloat(
          state.items.reduce((sum, i) => sum + i.subtotal, 0).toFixed(2)
        );
      }
    },
    clearCart(state) {
      state.items = [];
      state.totalQuantity = 0;
      state.totalPrice = 0;
    },
  },
});

export const { addToCart, removeFromCart, updateQuantity, clearCart } = cartSlice.actions;
export default cartSlice.reducer;

// Selectors
export const selectCartItems      = state => state.cart.items;
export const selectTotalQuantity  = state => state.cart.totalQuantity;
export const selectTotalPrice     = state => state.cart.totalPrice;
