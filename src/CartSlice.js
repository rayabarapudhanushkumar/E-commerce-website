
import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
    name: "cart",

    initialState: [],

    reducers: {
        addToCart: (state, action) => {

            let existingItem = state.find(
                item => item.name === action.payload.name
            );

            if (existingItem) {
                existingItem.quantity += 1;
            }
            else {
                let finalObject = {
                    ...action.payload,
                    quantity: 1
                };

                state.push(finalObject);
            }
        },
        decreaseQuantity: (state, action) => {
      const existingItem = state.find(
        (item) => item.name === action.payload.name
      );
      if (existingItem) {
        if (existingItem.quantity > 1) {
          existingItem.quantity -= 1;
        } else {
          return state.filter((item) => item.name !== action.payload.name);
        }
      }
    },
    removeFromCart: (state, action) => {
      return state.filter((item) => item.name !== action.payload.name);
    },
    clearCart: () => {
      return [];
    },
    }
});

export const { addToCart,decreaseQuantity,removeFromCart,clearCart } = cartSlice.actions;

export default cartSlice.reducer;
