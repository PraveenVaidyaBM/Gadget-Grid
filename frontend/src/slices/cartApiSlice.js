import { createAsyncThunk } from "@reduxjs/toolkit";
import { CART_URL } from "../utils/constant";
import { apiSlice } from "./apiSlices";

let cartUpdateQueue = Promise.resolve();

export const cartApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    getCart: builder.query({
      query: () => CART_URL,
    }),
    updateCart: builder.mutation({
      query: ({ cartItems, shippingAddress, paymentMethod }) => ({
        url: CART_URL,
        method: "PUT",
        body: {
          cartItems: cartItems.map(({ _id, qty }) => ({ _id, qty })),
          shippingAddress,
          paymentMethod,
        },
      }),
    }),
  }),
});

export const { useGetCartQuery } = cartApiSlice;

export const persistCartAction = createAsyncThunk(
  "cart/persistAction",
  async (cartAction, { dispatch, getState, rejectWithValue }) => {
    dispatch(cartAction);
    const cart = getState().cart;
    const currentUpdate = cartUpdateQueue
      .catch(() => undefined)
      .then(() =>
        dispatch(cartApiSlice.endpoints.updateCart.initiate(cart)).unwrap(),
      );
    cartUpdateQueue = currentUpdate;

    try {
      await currentUpdate;
      return true;
    } catch (error) {
      return rejectWithValue(
        error?.data?.message || error?.error || "Could not save your cart.",
      );
    }
  },
);
