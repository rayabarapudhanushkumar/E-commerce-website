
import { configureStore } from "@reduxjs/toolkit";

import cartReducers from "./redux/CartSlice";

const store = configureStore({
    reducer: {
        cart: cartReducers
    }
});

export default store;
