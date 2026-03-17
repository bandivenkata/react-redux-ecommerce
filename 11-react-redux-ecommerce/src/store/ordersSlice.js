import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const placeOrder = createAsyncThunk(
  'orders/place',
  async ({ cartItems, totalPrice, customerInfo }) => {
    await new Promise(resolve => setTimeout(resolve, 800));
    return {
      orderId:      `ORD-${Date.now()}`,
      items:        cartItems,
      totalPrice,
      customerInfo,
      status:       'CONFIRMED',
      placedAt:     new Date().toISOString(),
      estimatedDelivery: new Date(Date.now() + 5 * 86400000).toDateString(),
    };
  }
);

const ordersSlice = createSlice({
  name: 'orders',
  initialState: { current: null, history: [], loading: false, error: null },
  reducers: {
    clearCurrentOrder(state) { state.current = null; },
  },
  extraReducers: builder => {
    builder
      .addCase(placeOrder.pending, state => { state.loading = true; state.error = null; })
      .addCase(placeOrder.fulfilled, (state, action) => {
        state.loading = false;
        state.current = action.payload;
        state.history.unshift(action.payload);
      })
      .addCase(placeOrder.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { clearCurrentOrder } = ordersSlice.actions;
export default ordersSlice.reducer;
