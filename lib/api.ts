import axios, {
    AxiosInstance,
    AxiosRequestConfig,
    AxiosResponse,
    InternalAxiosRequestConfig,
  } from "axios";
  import Cookies from "js-cookie";
  import { API_ENDPOINTS } from "./urls";
  
  // API Configuration
  export const API_CONFIG = {
    baseURL: process.env.NEXT_PUBLIC_APP_BACKEND_BASE_URL!,
    timeout: 10000,
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
  };
  
  // axios instance
  export const api: AxiosInstance = axios.create(API_CONFIG);
  
  // Request interceptor to add auth token
  api.interceptors.request.use(
    (config) => {
      const token = Cookies.get("access_token");
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    },
    (error) => {
      return Promise.reject(error);
    }
  );
  
  // Response interceptor
  api.interceptors.response.use(
    (response: AxiosResponse) => {
      return response;
    },
    async (error) => {
      const originalRequest = error.config;
  
      if (error?.response?.status === 401 && !originalRequest._retry) {
        originalRequest._retry = true;
  
        try {
          // Try to refresh the token
          const refreshToken = Cookies.get("refresh_token");
  
          if (refreshToken) {
            const refreshResponse = await apiUtils.post<{
              success: boolean;
              data?: {
                accessToken: string;
                refreshToken?: string;
                user?: {
                  id: string;
                  email: string;
                  firstName: string;
                  lastName: string;
                  role: string;
                  isVerified: boolean;
                  twoFactorEnabled?: boolean;
                };
              };
            }>(API_ENDPOINTS.auth., {
              refreshToken,
            });
  
            if (refreshResponse.success && refreshResponse.data?.accessToken) {
              // Update tokens
              const newAccessToken = refreshResponse.data.accessToken;
              const newRefreshToken =
                refreshResponse.data.refreshToken || refreshToken;
  
              Cookies.set("access_token", newAccessToken, { expires: 1 });
              if (newRefreshToken !== refreshToken) {
                Cookies.set("refresh_token", newRefreshToken, { expires: 7 });
              }
  
              // Update auth store with new user data if available
              if (refreshResponse.data.user) {
                const { useAuthStore } = await import("@/context/auth");
                useAuthStore
                  .getState()
                  .setTokens(newAccessToken, newRefreshToken);
              }
  
              // Update the original request with new token
              originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
  
              // Retry the original request
              return api(originalRequest);
            }
          }
        } catch (refreshError) {
          // Token refresh failed, redirect to login
        }
  
        Cookies.remove("access_token");
        Cookies.remove("refresh_token");
  
        if (typeof window !== "undefined") {
          window.location.href = "/auth/signin";
        }
      }
  
      return Promise.reject(error);
    }
  );
  
  // Query parameter builder
  export const buildQueryParams = (params: Record<string, any>): string => {
    const searchParams = new URLSearchParams();
  
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== "") {
        searchParams.append(key, String(value));
      }
    });
  
    return searchParams.toString();
  };
  
  // URL parameter builder for dynamic routes
  export const buildUrl = (
    url: string,
    params: Record<string, string>
  ): string => {
    let finalUrl = url;
  
    Object.entries(params).forEach(([key, value]) => {
      finalUrl = finalUrl.replace(`:${key}`, value);
    });
  
    return finalUrl;
  };
  
  // API utility functions with enhanced error handling
  export const apiUtils = {
    // GET request
    get: async <T>(url: string, config?: AxiosRequestConfig): Promise<T> => {
      const response = await api.get<T>(url, config);
      return response.data;
    },
  
    // POST request
    post: async <T>(
      url: string,
      data?: any,
      config?: AxiosRequestConfig
    ): Promise<T> => {
      const response = await api.post<T>(url, data, config);
      return response.data;
    },
  
    // PUT request
    put: async <T>(
      url: string,
      data?: any,
      config?: AxiosRequestConfig
    ): Promise<T> => {
      const response = await api.put<T>(url, data, config);
      return response.data;
    },
  
    // PATCH request
    patch: async <T>(
      url: string,
      data?: any,
      config?: AxiosRequestConfig
    ): Promise<T> => {
      const response = await api.patch<T>(url, data, config);
      return response.data;
    },
  
    // DELETE request
    delete: async <T>(url: string, config?: AxiosRequestConfig): Promise<T> => {
      const response = await api.delete<T>(url, config);
      return response.data;
    },
  
    // Helper for dynamic URLs with parameters
    getWithParams: async <T>(
      url: string,
      params: Record<string, string>,
      config?: AxiosRequestConfig
    ): Promise<T> => {
      const finalUrl = buildUrl(url, params);
      const response = await api.get<T>(finalUrl, config);
      return response.data;
    },
  
    // Helper for POST with dynamic URL parameters
    postWithParams: async <T>(
      url: string,
      params: Record<string, string>,
      data?: any,
      config?: AxiosRequestConfig
    ): Promise<T> => {
      const finalUrl = buildUrl(url, params);
      const response = await api.post<T>(finalUrl, data, config);
      return response.data;
    },
  
    // Helper for PUT with dynamic URL parameters
    putWithParams: async <T>(
      url: string,
      params: Record<string, string>,
      data?: any,
      config?: AxiosRequestConfig
    ): Promise<T> => {
      const finalUrl = buildUrl(url, params);
      const response = await api.put<T>(finalUrl, data, config);
      return response.data;
    },
  
    // Helper for PATCH with dynamic URL parameters
    patchWithParams: async <T>(
      url: string,
      params: Record<string, string>,
      data?: any,
      config?: AxiosRequestConfig
    ): Promise<T> => {
      const finalUrl = buildUrl(url, params);
      const response = await api.patch<T>(finalUrl, data, config);
      return response.data;
    },
  
    // Helper for DELETE with dynamic URL parameters
    deleteWithParams: async <T>(
      url: string,
      params: Record<string, string>,
      config?: AxiosRequestConfig
    ): Promise<T> => {
      const finalUrl = buildUrl(url, params);
      const response = await api.delete<T>(finalUrl, config);
      return response.data;
    },
  };
  
  // Error handling utility
  export const handleApiError = (error: any): string => {
    if (error?.response?.data?.message) {
      return error.response.data.message;
    }
  
    if (error?.message) {
      return error.message;
    }
  
    return "An unexpected error occurred";
  };
  