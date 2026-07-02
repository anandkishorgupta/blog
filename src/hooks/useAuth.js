"use client";

import { useCallback, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import {
  login as loginThunk,
  register as registerThunk,
  logout as logoutAction,
  clearError,
  selectAuth,
  selectIsAuthenticated,
} from "@/store/authSlice";

export function useAuth(options = {}) {
  const { redirectTo, redirectIfFound } = options;
  const dispatch = useDispatch();
  const router = useRouter();

  const { user, status, error } = useSelector(selectAuth);
  const isAuthenticated = useSelector(selectIsAuthenticated);

  const login = useCallback(
    async (credentials) => {
      const result = await dispatch(loginThunk(credentials));
      return loginThunk.fulfilled.match(result);
    },
    [dispatch]
  );

  const register = useCallback(
    async (form) => {
      const result = await dispatch(registerThunk(form));
      return registerThunk.fulfilled.match(result);
    },
    [dispatch]
  );

  const logout = useCallback(() => {
    dispatch(logoutAction());
    router.replace("/login");
  }, [dispatch, router]);

  const resetError = useCallback(() => dispatch(clearError()), [dispatch]);

  // Redirect handling for protected/guest pages.
  useEffect(() => {
    if (redirectTo && !redirectIfFound && !isAuthenticated) {
      router.replace(redirectTo);
    }
    if (redirectTo && redirectIfFound && isAuthenticated) {
      router.replace(redirectTo);
    }
  }, [isAuthenticated, redirectTo, redirectIfFound, router]);

  return {
    user,
    isAuthenticated,
    status,
    error,
    loading: status === "loading",
    login,
    register,
    logout,
    resetError,
  };
}

export default useAuth;
