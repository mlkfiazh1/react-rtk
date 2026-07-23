import { createSlice } from "@reduxjs/toolkit";
import { deleteCookie, getCookie, setCookie } from "../utils/cookies";

function readStoredUser() {
  try {
    const raw = localStorage.getItem("hireboard-user");
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

const authSlice = createSlice({
  name: "auth",
  initialState: {
    token: getCookie("hireboard-token"),
    user: readStoredUser(),
  },
  reducers: {
    setCredentials(state, action) {
      const payload = action.payload;
      state.token = payload.accessToken;
      state.user = {
        id: payload.id,
        username: payload.username,
        email: payload.email,
        firstName: payload.firstName,
        lastName: payload.lastName,
        image: payload.image,
      };
      setCookie("hireboard-token", state.token, 7);
      localStorage.setItem("hireboard-user", JSON.stringify(state.user));
    },
    logout(state) {
      state.user = null;
      state.token = null;
      deleteCookie("hireboard-token");
      localStorage.removeItem("hireboard-user");
    },
  },
});

export const { setCredentials, logout } = authSlice.actions;
export default authSlice.reducer;
