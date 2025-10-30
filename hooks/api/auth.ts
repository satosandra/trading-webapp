import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiUtils } from "@/lib/api";
import { API_ENDPOINTS } from "@/lib/urls";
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

// Register
export const useRegister = () =>
  useMutation<RegisterResponse, unknown, RegisterRequest>({
    mutationFn: (payload) =>
      apiUtils.post(API_ENDPOINTS.auth.register, payload),
  });

// Login
export const useLogin = () =>
  useMutation<LoginResponse, unknown, LoginRequest>({
    mutationFn: (payload) => apiUtils.post(API_ENDPOINTS.auth.login, payload),
  });

// Logout
export const useLogout = () =>
  useMutation<{ message: string }, unknown, void>({
    mutationFn: () => apiUtils.post(API_ENDPOINTS.auth.logout),
  });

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
  useMutation<ResendOTPResponse, unknown, void>({
    mutationFn: () => apiUtils.post(API_ENDPOINTS.auth.phone.resendOtp),
  });

export const useVerifyPhone = () =>
  useMutation<OTPResponse, unknown, OTPRequest>({
    mutationFn: (payload) =>
      apiUtils.post(API_ENDPOINTS.auth.phone.verify, payload),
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
  useMutation<ResendOTPResponse, unknown, void>({
    mutationFn: () => apiUtils.post(API_ENDPOINTS.auth.password.resendOtp),
  });

export const useVerifyPasswordToken = () =>
  useMutation<OTPResponse, unknown, OTPRequest>({
    mutationFn: (payload) =>
      apiUtils.post(API_ENDPOINTS.auth.password.verifyToken, payload),
  });

export const useResetPassword = () =>
  useMutation<
    ChangePasswordResponse,
    unknown,
    { token: string; new_password: string }
  >({
    mutationFn: (payload) =>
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
  useMutation<PinResponse, unknown, PinRequest>({
    mutationFn: (payload) =>
      apiUtils.post(API_ENDPOINTS.auth.pin.change, payload),
  });

export const useResetPin = () =>
  useMutation<PinResponse, unknown, { token: string; new_pin: string }>({
    mutationFn: (payload) =>
      apiUtils.post(API_ENDPOINTS.auth.pin.reset, payload),
  });
