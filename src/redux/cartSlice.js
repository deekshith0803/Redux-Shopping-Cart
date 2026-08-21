import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [],
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const existingItem = state.items.find(
        (item) => item.id === action.payload.id,
      );
      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.items.push({
          ...action.payload,
          quantity: 1,
        });
      }
    },
    removeCartItem: (state, action) => {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },
    updateQuantity: (state, action) => {
      const existingItem = state.items.find(
        (item) => item.id === action.payload.id,
      );
      if (existingItem) {
        if (action.payload.quantity === 0) {
          state.items = state.items.filter(
            (item) => item.id !== action.payload.id,
          );
        }
      } else {
        existingItem.quantity = action.payload.quantity;
      }
    },
  },
});

export const { addToCart, removeCartItem, updateQuantity } = cartSlice.actions;
export default cartSlice.reducer;
