import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiUtils } from "@/lib/api";
import { API_ENDPOINTS } from "@/lib/urls";
import Cookies from "js-cookie";
import {
  RegisterRequest,
  RegisterResponse,
  LoginRequest,
  LoginResponse,
  OTPRequest,
  OTPResponse,
  ResendOTPResponse,
  ChangePasswordRequest,
  ChangePasswordResponse,
  PinRequest,
  PinResponse,
  Toggle2FAResponse,
} from "@/types/auth";
import { useAuthStore } from "@/context/auth";
import { useRouter } from "next/navigation";
import { popup } from "../custom-toast";

// Register

export function useRegister() {
  const { setUser } = useAuthStore();
  // const router = useRouter();
  // const queryClient = useQueryClient();
  // const baseRegister = useApiRegister();
  return useMutation<RegisterResponse, unknown, RegisterRequest>({
    mutationFn: (payload) =>
      apiUtils.post(API_ENDPOINTS.auth.register, payload),
    onSuccess: (data) => {
      Cookies.set("ksb_access_token", data.data.token, { expires: 1 });
      setUser(data.data.user);
    },
  });
}

export function useLogin() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { setAuthData } = useAuthStore();

  return useMutation<LoginResponse, unknown, LoginRequest>({
    mutationFn: (payload) => apiUtils.post(API_ENDPOINTS.auth.login, payload),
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
      Cookies.set("ksb_access_token", data.data.token, { expires: 1 });
      if (data.data.refresh_token) {
        Cookies.set("refresh_token", data.data.refresh_token, { expires: 7 });
      }
      // Store user state
      if (data.data.user) {
        setAuthData(data.data.user, data.data.token, data.data.refresh_token);
      }
      popup.success(data.message || "Login successful");
      queryClient.clear();
      // Always redirect to dashboard
      router.replace("/dashboard");
      // window.location.href ="/dashboard"
    },
    onError: (error: any) => {
      popup.error(
        error?.response?.data?.message || error?.message || "Login failed"
      );
    },
  });
}

// Logout

export function useLogout() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { logout } = useAuthStore();

  return useMutation({
    mutationFn: () => apiUtils.post(API_ENDPOINTS.auth.logout),
    onSuccess: () => {
      popup.success("Log out successful");
      Cookies.remove("ksb_access_token");
      Cookies.remove("refresh_token");
      logout();
      queryClient.clear();
      router.push("/auth/signin");
    },
    onError: () => {
      popup.error("Error logging out");
      Cookies.remove("ksb_access_token");
      Cookies.remove("refresh_token");
      logout();
      queryClient.clear();
      router.push("/");
    },
  });
}

// Email Verification
export const useResendEmailOtp = () =>
  useMutation<ResendOTPResponse, unknown, void>({
    mutationFn: () => apiUtils.post(API_ENDPOINTS.auth.email.resendOtp),
  });

export const useVerifyEmail = () =>
  useMutation<OTPResponse, unknown, OTPRequest>({
    mutationFn: (payload) =>
      apiUtils.post(API_ENDPOINTS.auth.email.verify, payload),
  });

// Phone Verification
export const useResendPhoneOtp = () =>
  useMutation({
    mutationFn: (data: { phone: string; phone_code: string }) =>
      apiUtils.post(API_ENDPOINTS.auth.phone.resendOtp, data),
  });

export const useVerifyPhone = () =>
  useMutation({
    mutationFn: (payload: {
      token: string;
      phone_code: string;
      phone: string;
    }) => apiUtils.post(API_ENDPOINTS.auth.phone.verify, payload),
  });

// 2FA
export const useResend2FAOtp = () =>
  useMutation<ResendOTPResponse, unknown, void>({
    mutationFn: () => apiUtils.post(API_ENDPOINTS.auth.twoFactor.resendOtp),
  });

export const useVerify2FAOtp = () =>
  useMutation<OTPResponse, unknown, OTPRequest>({
    mutationFn: (payload) =>
      apiUtils.post(API_ENDPOINTS.auth.twoFactor.verifyOtp, payload),
  });

export const useToggle2FA = () =>
  useMutation<Toggle2FAResponse, unknown, void>({
    mutationFn: () => apiUtils.put(API_ENDPOINTS.auth.twoFactor.toggle),
  });

// Password
export const useResendPasswordResetOtp = () =>
  useMutation({
    mutationFn: async (email: string) =>
      apiUtils.post(API_ENDPOINTS.auth.password.resendOtp, { email }),
  });

export const useVerifyPasswordToken = () =>
  useMutation({
    mutationFn: (data: { email: string; token: string }) =>
      apiUtils.post(API_ENDPOINTS.auth.password.verifyToken, data),
  });

export const useResetPassword = () =>
  useMutation({
    mutationFn: (payload: { email: string; password: string; token: string }) =>
      apiUtils.post(API_ENDPOINTS.auth.password.reset, payload),
  });

export const useChangePassword = () =>
  useMutation<ChangePasswordResponse, unknown, ChangePasswordRequest>({
    mutationFn: (payload) =>
      apiUtils.post(API_ENDPOINTS.auth.password.change, payload),
  });

// Pin
export const useResendPinOtp = () =>
  useMutation<ResendOTPResponse, unknown, void>({
    mutationFn: () => apiUtils.post(API_ENDPOINTS.auth.pin.resendOtp),
  });

export const useVerifyPinToken = () =>
  useMutation<OTPResponse, unknown, OTPRequest>({
    mutationFn: (payload) =>
      apiUtils.post(API_ENDPOINTS.auth.pin.verifyToken, payload),
  });

export const useSetPin = () =>
  useMutation<PinResponse, unknown, PinRequest>({
    mutationFn: (payload) => apiUtils.post(API_ENDPOINTS.auth.pin.set, payload),
  });

export const useChangePin = () =>
  useMutation({
    mutationFn: (payload: { old_pin: string; pin: string }) =>
      apiUtils.post(API_ENDPOINTS.auth.pin.change, payload),
  });

export const useResetPin = () =>
  useMutation<PinResponse, unknown, { token: string; new_pin: string }>({
    mutationFn: (payload) =>
      apiUtils.post(API_ENDPOINTS.auth.pin.reset, payload),
  });
