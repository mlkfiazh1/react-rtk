import { configureStore } from "@reduxjs/toolkit";
import uiReducer from "./uiSlice";
import authSlice from "./authSlice";
import { loginApi } from "../apis/loginApi";
import { jobsApi } from "../apis/jobsApi";

export const store = configureStore({
  reducer: {
    ui: uiReducer,
    auth: authSlice,
    [loginApi.reducerPath]: loginApi.reducer,
    [jobsApi.reducerPath]: jobsApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(loginApi.middleware, jobsApi.middleware),
});
