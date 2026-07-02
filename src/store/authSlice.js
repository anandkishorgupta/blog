import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { loginRequest, registerRequest } from "@/lib/api";
import {
  saveToken,
  clearToken,
  getToken,
  decodeToken,
  isTokenExpired,
} from "@/lib/jwt";

// Rehydrate auth state from a token already in localStorage.
function initialAuthState() {
  const token = getToken();
  if (token && !isTokenExpired(token)) {
    const payload = decodeToken(token);
    return {
      token,
      user: payload
        ? {
            id: payload.sub,
            name: payload.name,
            email: payload.email,
            username: payload.username,
          }
        : null,
      status: "idle",
      error: null,
    };
  }
  if (token) clearToken();
  return { token: null, user: null, status: "idle", error: null };
}

export const login = createAsyncThunk(
  "auth/login",
  async (credentials, { rejectWithValue }) => {
    try {
      const { token, user } = await loginRequest(credentials);
      saveToken(token);
      return { token, user };
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

export const register = createAsyncThunk(
  "auth/register",
  async (form, { rejectWithValue }) => {
    try {
      const { token, user } = await registerRequest(form);
      saveToken(token);
      return { token, user };
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

const authSlice = createSlice({
  name: "auth",
  initialState: initialAuthState(),
  reducers: {
    logout(state) {
      clearToken();
      state.token = null;
      state.user = null;
      state.status = "idle";
      state.error = null;
    },
    clearError(state) {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    const pending = (state) => {
      state.status = "loading";
      state.error = null;
    };
    const rejected = (state, action) => {
      state.status = "failed";
      state.error = action.payload || "Something went wrong.";
    };
    const fulfilled = (state, action) => {
      state.status = "succeeded";
      state.token = action.payload.token;
      state.user = action.payload.user;
    };
    builder
      .addCase(login.pending, pending)
      .addCase(login.fulfilled, fulfilled)
      .addCase(login.rejected, rejected)
      .addCase(register.pending, pending)
      .addCase(register.fulfilled, fulfilled)
      .addCase(register.rejected, rejected);
  },
});

export const { logout, clearError } = authSlice.actions;

export const selectAuth = (state) => state.auth;
export const selectIsAuthenticated = (state) => Boolean(state.auth.token);

export default authSlice.reducer;
