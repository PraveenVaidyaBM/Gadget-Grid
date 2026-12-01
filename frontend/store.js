import { configureStore }  from "@reduxjs/toolkit"
import { apiSlice } from "./src/slices/apiSlices";
import { cartApiSlice } from "./src/slices/cartApiSlice";
import cartSliceReducer from "./src/slices/cartSlice";
import authSliceReducer from "./src/slices/authSlice";

const store = configureStore({
    reducer: {
        [apiSlice.reducerPath]: apiSlice.reducer, 
        cart: cartSliceReducer,
        auth:authSliceReducer
    },
    middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(cartApiSlice.middleware),
    devTools: true,
})



export default store;