import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  userInfo: null,
  initialized: false,
  error: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setCredentials: (state, action) => {
      state.userInfo = action.payload;
      state.initialized = true;
      state.error = null;
    },
    finishAuthInitialization: (state) => {
      state.initialized = true;
      state.error = null;
    },
    failAuthInitialization: (state, action) => {
      state.initialized = true;
      state.error = action.payload;
    },
    logout: (state) => {
      state.userInfo = null;
      state.initialized = true;
      state.error = null;
    }
  },
});

export const {
  setCredentials,
  finishAuthInitialization,
  failAuthInitialization,
  logout,
} = authSlice.actions;

export default authSlice.reducer;
