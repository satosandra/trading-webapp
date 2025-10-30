"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter, usePathname } from "next/navigation";
import Cookies from "js-cookie";
import { useAuthStore } from "@/context/auth";
import React from "react";
import {
  useLogin as useApiLogin,
  useLogout as useApiLogout,
  useRegister as useApiRegister,
} from "./auth";
import { LoginRequest, RegisterRequest } from "@/types/auth";
import { popup } from "../custom-toast";

// Smart login mutation
export function useLogin() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { setAuthData } = useAuthStore();
  const baseLogin = useApiLogin();

  return useMutation({
    mutationFn: (credentials: LoginRequest) =>
      baseLogin.mutateAsync(credentials),
    onSuccess: (data, variables) => {
      const email = variables.email;
      // 2FA midway: redirect if required
      if (!data.data && data.message && data.message.match(/2fa/i)) {
        router.push(`/auth/2fa-verify?email=${encodeURIComponent(email)}`);
        return;
      }
      // 2FA enabled for user
      if (data.data?.user?.twoFactorEnabled) {
        router.push(`/auth/2fa-verify?email=${encodeURIComponent(email)}`);
        return;
      }
      // Set auth cookies
      Cookies.set("access_token", data.data.access_token, { expires: 1 });
      if (data.data.refresh_token) {
        Cookies.set("refresh_token", data.data.refresh_token, { expires: 7 });
      }
      // Store user state
      if (data.data.user) {
        setAuthData(
          data.data.user,
          data.data.access_token,
          data.data.refresh_token
        );
      }
      popup.success(data.message || "Login successful");
      queryClient.clear();
      // Always redirect to dashboard
      router.replace("/dashboard");
    },
    onError: (error: any) => {
      popup.error(
        error?.response?.data?.message || error?.message || "Login failed"
      );
    },
  });
}

export function useLogout() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { logout } = useAuthStore();
  const pathname = usePathname();
  const baseLogout = useApiLogout();

  return useMutation({
    mutationFn: () => baseLogout.mutateAsync(),
    onSuccess: () => {
      popup.success("Log out successful");
      Cookies.remove("access_token");
      Cookies.remove("refresh_token");
      logout();
      queryClient.clear();
      if (pathname.startsWith("/dashboard")) {
        window.location.href = "/";
      }
    },
    onError: () => {
      popup.error("Error logging out");
      Cookies.remove("access_token");
      Cookies.remove("refresh_token");
      logout();
      queryClient.clear();
      router.push("/");
    },
  });
}

export function useRegister() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const baseRegister = useApiRegister();
  return useMutation({
    mutationFn: (data: RegisterRequest) => baseRegister.mutateAsync(data),
    onSuccess: (data) => {
      popup.success(data.message || "Registration successful");
      queryClient.clear();
      // After registration, go to login/signin page
      router.replace("/auth/signin");
    },
    onError: (error: any) => {
      popup.error(
        error?.response?.data?.message ||
          error?.message ||
          "Registration failed"
      );
    },
  });
}
// Zustand-powered hooks for derived auth state
export function useAuthUser() {
  const { user, isInitialized, initializeAuth } = useAuthStore();
  React.useEffect(() => {
    if (!isInitialized) initializeAuth();
  }, [isInitialized, initializeAuth]);
  return { user, isLoading: !isInitialized, isAuthenticated: !!user };
}
export function useIsAuthenticated() {
  const { user, isInitialized } = useAuthStore();
  return { isAuthenticated: !!user, isLoading: !isInitialized, user };
}
