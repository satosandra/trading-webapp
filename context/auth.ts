import { create } from "zustand";
import { persist } from "zustand/middleware";
import { extractUserFromToken, isTokenExpired } from "@/lib/utils";
import { apiUtils } from "@/lib/api";
import Cookies from "js-cookie";
import { API_ENDPOINTS } from "@/lib/urls";
import { User } from "@/types/user";

interface AuthState {
  user: User | null;
  accessToken: string | null;
  refreshToken: string | null;
  isInitialized: boolean;
  isRefreshing: boolean;

  // Actions
  setUser: (user: User | null) => void;
  setTokens: (accessToken: string, refreshToken?: string) => void;
  setAuthData: (
    user: User | Vendor,
    accessToken: string,
    refreshToken?: string
  ) => void;
  logout: () => void;
  initializeAuth: () => void;
  syncUserFromToken: () => void;
  fetchCompleteUserData: () => Promise<boolean>;
  refreshAccessToken: () => Promise<boolean>;
  refreshUserProfile: () => Promise<boolean>;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      accessToken: null,
      refreshToken: null,
      isInitialized: false,
      isRefreshing: false,

      setUser: (user) => set({ user }),

      setTokens: (accessToken, refreshToken) => {
        if (!accessToken) {
          set({
            accessToken: null,
            refreshToken: null,
            user: null,
            isInitialized: true,
          });
          return;
        }

        // Extract basic user data from token (fallback)
        const user = extractUserFromToken(accessToken);
        set({
          accessToken,
          refreshToken: refreshToken || null,
          user,
          isInitialized: true,
        });
      },

      setAuthData: (user, accessToken, refreshToken) => {
        if (!accessToken) {
          set({
            accessToken: null,
            refreshToken: null,
            user: null,
            isInitialized: true,
          });
          return;
        }

        // Store complete user data from API response
        set({
          accessToken,
          refreshToken: refreshToken || null,
          user,
          isInitialized: true,
        });
      },

      logout: () => {
        // Clear cookies
        Cookies.remove("access_token");
        Cookies.remove("refresh_token");

        set({
          user: null,
          accessToken: null,
          refreshToken: null,
          isInitialized: true,
          isRefreshing: false,
        });
      },

      initializeAuth: () => {
        const { accessToken, user } = get();

        if (accessToken && !isTokenExpired(accessToken)) {
          // If we have complete user data, keep it
          if (user && user.firstName && user.lastName) {
            set({ isInitialized: true });
          } else {
            // Only extract from token if we don't have complete user data
            const basicUser = extractUserFromToken(accessToken);
            set({ user: basicUser, isInitialized: true });
          }
        } else {
          // Clear invalid tokens
          if (accessToken) {
            set({
              user: null,
              accessToken: null,
              refreshToken: null,
              isInitialized: true,
            });
          } else {
            set({ isInitialized: true });
          }
        }
      },

      syncUserFromToken: () => {
        const { accessToken, user } = get();

        if (accessToken && !isTokenExpired(accessToken)) {
          // If we have complete user data, keep it
          if (user && user.firstName && user.lastName) {
            // Don't override complete user data with basic JWT data
            return;
          } else {
            // Only extract from token if we don't have complete user data
            const basicUser = extractUserFromToken(accessToken);
            set({ user: basicUser });
          }
        } else {
          // Clear invalid tokens
          if (accessToken) {
            set({
              user: null,
              accessToken: null,
              refreshToken: null,
            });
          } else {
            set({ user: null });
          }
        }
      },

      // Fetch complete user data from server
      fetchCompleteUserData: async () => {
        const { accessToken, user } = get();

        if (!accessToken || isTokenExpired(accessToken)) {
          return false;
        }

        // Only fetch if we don't have complete user data
        if (user && user.firstName && user.lastName) {
          return true;
        }

        try {
          const response = await apiUtils.get<{
            success: boolean;
            data?: {
              user: User | Vendor;
            };
          }>(API_ENDPOINTS.user.getProfile);

          if (response.success && response.data?.user) {
            set({ user: response.data.user });
            return true;
          } else {
            return false;
          }
        } catch (error) {
          return false;
        }
      },

      refreshAccessToken: async () => {
        const { refreshToken, isRefreshing } = get();

        // Prevent multiple simultaneous refresh attempts
        if (isRefreshing) {
          return false;
        }

        if (!refreshToken) {
          return false;
        }

        set({ isRefreshing: true });

        try {
          const response = await apiUtils.post<{
            success: boolean;
            data?: {
              accessToken: string;
              refreshToken?: string;
              user?: User | Vendor;
            };
          }>(API_ENDPOINTS.auth.refreshToken, {
            refreshToken,
          });

          if (response.success && response.data?.accessToken) {
            const newAccessToken = response.data.accessToken;
            const newRefreshToken = response.data.refreshToken || refreshToken;

            // Use complete user data from response if available, otherwise extract from token
            let user: User | null = null;
            if (response.data.user) {
              user = response.data.user;
            } else {
              user = extractUserFromToken(newAccessToken);
            }

            Cookies.set("access_token", newAccessToken, { expires: 1 });
            if (newRefreshToken !== refreshToken) {
              Cookies.set("refresh_token", newRefreshToken, { expires: 7 });
            }

            set({
              accessToken: newAccessToken,
              refreshToken: newRefreshToken,
              user,
              isRefreshing: false,
            });

            return true;
          } else {
            return false;
          }
        } catch (error) {
          // Clear tokens on refresh failure
          Cookies.remove("access_token");
          Cookies.remove("refresh_token");

          set({
            user: null,
            accessToken: null,
            refreshToken: null,
            isRefreshing: false,
          });

          return false;
        }
      },

      // Refresh user profile with latest data from server
      refreshUserProfile: async () => {
        const { accessToken } = get();

        if (!accessToken || isTokenExpired(accessToken)) {
          return false;
        }

        try {
          const response = await apiUtils.get<{
            success: boolean;
            data?: {
              user: User | Vendor;
            };
          }>(API_ENDPOINTS.user.getProfile);

          if (response.success && response.data?.user) {
            // Update only the user data, keep existing tokens
            set({ user: response.data.user });
            return true;
          } else {
            return false;
          }
        } catch (error) {
          return false;
        }
      },
    }),
    {
      name: "auth-storage",
      partialize: (state) => ({
        accessToken: state.accessToken,
        refreshToken: state.refreshToken,
        user: state.user,
      }),
    }
  )
);
