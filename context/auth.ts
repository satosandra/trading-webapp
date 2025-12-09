import { create } from "zustand";
import { persist } from "zustand/middleware";
// import { extractUserFromToken, isTokenExpired } from "@/lib/utils"; // No longer import extractUserFromToken
import { isTokenExpired, decodeJWT } from "@/lib/utils";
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
  setAuthData: (user: User, accessToken: string, refreshToken?: string) => void;
  logout: () => void;
  initializeAuth: () => void;
  // fetchCompleteUserData: () => Promise<boolean>;
  // refreshAccessToken: () => Promise<boolean>;
  // refreshUserProfile: () => Promise<boolean>;
}

// Helper for scheduling auto logout
let logoutTimeout: ReturnType<typeof setTimeout> | null = null;
function scheduleAutoLogout(
  token: string | null | undefined,
  logoutFn: () => void
) {
  // Clear any previous timer
  if (logoutTimeout) clearTimeout(logoutTimeout);
  if (!token) return;

  const decoded = decodeJWT(token);
  if (!decoded || !decoded.exp) return;
  const currentTime = Math.floor(Date.now() / 1000);
  const msUntilExpiry = (decoded.exp - currentTime) * 1000;
  if (msUntilExpiry <= 0) {
    logoutFn();
    return;
  }
  logoutTimeout = setTimeout(() => {
    logoutFn();
    // Optionally, emit toast here if you want global UX
  }, msUntilExpiry);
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
          scheduleAutoLogout(null, () => get().logout());
          return;
        }
        set({
          accessToken,
          refreshToken: refreshToken || null,
          isInitialized: true,
        });
        // Will fetch/store user directly after login (no JWT parsing)
        scheduleAutoLogout(accessToken, () => get().logout());
      },

      setAuthData: (user, accessToken, refreshToken) => {
        if (!accessToken) {
          set({
            accessToken: null,
            refreshToken: null,
            user: null,
            isInitialized: true,
          });
          scheduleAutoLogout(null, () => get().logout());
          return;
        }
        set({
          accessToken,
          refreshToken: refreshToken || null,
          user,
          isInitialized: true,
        });
        scheduleAutoLogout(accessToken, () => get().logout());
      },

      logout: () => {
        Cookies.remove("ksb_access_token");
        Cookies.remove("refresh_token");
        if (logoutTimeout) clearTimeout(logoutTimeout); // destroy any previous auto-logout timer
        set({
          user: null,
          accessToken: null,
          refreshToken: null,
          isInitialized: true,
          isRefreshing: false,
        });
      },

      initializeAuth: () => {
        const { accessToken } = get();
        if (!accessToken || isTokenExpired(accessToken)) {
          get().logout();
          return;
        }
        set({ isInitialized: true });
        scheduleAutoLogout(accessToken, () => get().logout());
      },

      // // Fetch complete user data from server
      // fetchCompleteUserData: async () => {
      //   const { accessToken, user } = get();
      //   if (!accessToken || isTokenExpired(accessToken)) {
      //     get().logout();
      //     return false;
      //   }
      //   if (user && user.firstname && user.lastname) {
      //     return true;
      //   }
      //   try {
      //     const response = await apiUtils.get<{
      //       success: boolean;
      //       data?: { user: User };
      //     }>(API_ENDPOINTS.user.getProfile);
      //     if (response.success && response.data?.user) {
      //       set({ user: response.data.user });
      //       return true;
      //     } else {
      //       return false;
      //     }
      //   } catch (error) {
      //     return false;
      //   }
      // },

      // refreshAccessToken: async () => {
      //   const { refreshToken, isRefreshing } = get();
      //   if (isRefreshing) return false;
      //   if (!refreshToken) return false;
      //   set({ isRefreshing: true });
      //   try {
      //     const response = await apiUtils.post<{
      //       success: boolean;
      //       data?: {
      //         accessToken: string;
      //         refreshToken?: string;
      //         user?: User;
      //       };
      //     }>(API_ENDPOINTS.auth.refreshToken, { refreshToken });
      //     if (response.success && response.data?.accessToken) {
      //       const newAccessToken = response.data.accessToken;
      //       const newRefreshToken = response.data.refreshToken || refreshToken;
      //       let user: User | null = null;
      //       if (response.data.user) {
      //         user = response.data.user;
      //       }
      //       Cookies.set("access_token", newAccessToken, { expires: 1 });
      //       if (newRefreshToken !== refreshToken) {
      //         Cookies.set("refresh_token", newRefreshToken, { expires: 7 });
      //       }
      //       set({
      //         accessToken: newAccessToken,
      //         refreshToken: newRefreshToken,
      //         user,
      //         isRefreshing: false,
      //       });
      //       scheduleAutoLogout(newAccessToken, () => get().logout());
      //       return true;
      //     } else {
      //       return false;
      //     }
      //   } catch (error) {
      //     Cookies.remove("access_token");
      //     Cookies.remove("refresh_token");
      //     set({
      //       user: null,
      //       accessToken: null,
      //       refreshToken: null,
      //       isRefreshing: false,
      //     });
      //     scheduleAutoLogout(null, () => get().logout());
      //     return false;
      //   }
      // },

      // refreshUserProfile: async () => {
      //   const { accessToken } = get();
      //   if (!accessToken || isTokenExpired(accessToken)) {
      //     get().logout();
      //     return false;
      //   }
      //   try {
      //     const response = await apiUtils.get<{
      //       success: boolean;
      //       data?: { user: User };
      //     }>(API_ENDPOINTS.user.getProfile);
      //     if (response.success && response.data?.user) {
      //       set({ user: response.data.user });
      //       return true;
      //     } else {
      //       return false;
      //     }
      //   } catch (error) {
      //     return false;
      //   }
      // },
    }),
    {
      name: "ksb-auth-storage",
      partialize: (state) => ({
        accessToken: state.accessToken,
        refreshToken: state.refreshToken,
        user: state.user,
      }),
    }
  )
);
