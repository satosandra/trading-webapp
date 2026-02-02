import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiUtils } from "@/lib/api";
import { API_ENDPOINTS } from "@/lib/urls";
import Cookies from "js-cookie";
import {
  RegisterRequest,
  RegisterResponse,
  LoginRequest,
  LoginResponse,
  VerifyEmailRequest,
  VerifyEmailResponse,
  ResendEmailOTPRequest,
  ResendEmailOTPResponse,
  ChangePasswordRequest,
  ChangePasswordResponse,
  PinRequest,
  PinResponse,
  Toggle2FARequest,
  Toggle2FAResponse,
  ForgotPasswordRequest,
  ForgotPasswordResponse,
  ResetPasswordResponse,
  ResetPasswordRequest,
  LogoutResponse,
  Verify2FARequest,
  Verify2FAResponse,
  Resend2FARequest,
  Resend2FAResponse,
  SetPinResponse,
  SetPinRequest,
  ResendPhoneOTPResponse,
  ResendPhoneOTPRequest,
  VerifyPhoneResponse,
  GoogleAuthRequest,
  GoogleAuthResponse,
  VerifyPhoneRequest,
  ChangePinResponse,
  ChangePinRequest,
} from "@/types/auth";
import { useAuthStore } from "@/context/auth";
import { useRouter } from "next/navigation";
import { popup } from "../custom-toast";

// Register

export function useRegister() {
  const { setUser } = useAuthStore();
  // const router = useRouter();
  return useMutation<RegisterResponse, unknown, RegisterRequest>({
     mutationFn: (payload) => 
       apiUtils.post(API_ENDPOINTS.auth.register, payload),
     onSuccess: (data) => {
       popup.success(data.message || "Registration successful");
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

export function useLogin() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { setAuthData } = useAuthStore();

  return useMutation<LoginResponse, unknown, LoginRequest>({
    mutationFn: (payload) => apiUtils.post(API_ENDPOINTS.auth.login, payload),
    onSuccess: (data, variables) => {
   const email = variables.email;
   
   // Check if email is not verified 
   if (!data.success && data.message?.includes("verify your email")) {
    popup.error(data.message);
    router.push(`/auth/verify-email?email=${encodeURIComponent(email)}`);
    return;
   }

   // REPLACE THIS SECTION - Check for 2FA requirement safely
   if (!data.data || !data.data.accessToken) {
     // If no tokens, likely 2FA is required or email not verified
     router.push(`/auth/2fa-verify?email=${encodeURIComponent(email)}`);
     return;
   }
},
    
    // onSuccess: (data, variables) => {
    //    const email = variables.email;
       

    //    // Check if email is not verified 
    //    if (!data.success && data.message?.includes("verify your email")) {
    //     popup.error(data.message);
    //     router.push(`/auth/verify-email?email=${encodeURIComponent(email)}`);
    //     return;
    //    }

    //    // CHeck for 2FA requirement
    //    if (data.data?.user?.twoFactorEnabled) {
    //      router.push(`/auth/2fa-verify?email=${encodeURIComponent(email)}`);
    //      return;
    //    }

    //    // CHeck if remeberMe is true 
    //    if (variables.rememberMe) {
    //     localStorage.setItem("remembered_email", variables.email);
    //    } else { 
    //     localStorage.removeItem("remembered_email");
    //    }

    //    // Set auth cookies 
    //    Cookies.set("ksb_access_token", data.data.accessToken, { expires: 1 });
    //    Cookies.set("refresh_token", data.data.refreshToken, { expires: 7 });

    //    // Store user state 
    //    setAuthData(
    //     data.data.user,
    //     data.data.accessToken,
    //     data.data.refreshToken
    //    );

    //    popup.success(data.message || "Login successful");
    //    queryClient.clear();

    //    // Redirect to dashboard 
    //    window.location.href = "/dashboard";
    // },
    onError: (error: any) => {
      const errorMessage = error?.response?.data?.message || 
                           error?.message || 
                           "Login failed";
      // Handle email not verified error 
      if (error?.response?.data?.error === "EMAIL_NOT_VERIFIED") {
        popup.error(errorMessage);
        // You can optionally redirect to verify email page 
        return;
      }
      popup.error(errorMessage);
    },
  });
}

// Google Authentication 
export function useGoogleAuth() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { setAuthData } = useAuthStore();

  return useMutation<GoogleAuthResponse, unknown, GoogleAuthRequest>({
    mutationFn: (payload) => apiUtils.post(API_ENDPOINTS.auth.google, payload),
    onSuccess: (data) => {
      // Store tokens 
      Cookies.set("ksb_access_token", data.data.accessToken, { expires: 1 });
      Cookies.set("refresh_token", data.data.refreshToken, { expires: 7 });

      setAuthData(
        data.data.user,
        data.data.accessToken,
        data.data.refreshToken
      );

      // Check if new user needs verification 
      if (data.data.isNewUser) {
        popup.success("Google sign-in successful! Please verify your email to continue.");
        router.push(`/auth/verify-email-google?email=${encodeURIComponent(data.data.user.email)}`);
      } else {
        popup.success(data.message || "Login successful");
        queryClient.clear();
        window.location.href = "/dashboard";
      }
    },
    onError: (error: any) => {
      popup.error(
        error?.response?.data?.message ||
        error?.message || 
        "Google authentication failed"
      );
    },
  });
}

// Logout
export function useLogout() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { logout } = useAuthStore();

  return useMutation<LogoutResponse, unknown, void>({
     mutationFn: () => apiUtils.post(API_ENDPOINTS.auth.logout),
     onSuccess: (data) => {
      popup.success(data.message || "Logged out successfully");
      Cookies.remove("ksb_access_token");
      Cookies.remove("refresh_token");
      logout();
      queryClient.clear();
      router.push("/auth/signup");
     },
     onError: (error: any) => {
      popup.error(
        error?.response?.data?.message || 
        error?.message || 
        "Error loggin out"
      );
      Cookies.remove("ksb_access_token");
      Cookies.remove("refresh_token");
      logout();
      queryClient.clear();
      router.push("/auth/signin");
     },
  });
}


// Email Verification 
export const useVerifyEmail = () => 
   useMutation<VerifyEmailResponse, unknown, VerifyEmailRequest>({
     mutationFn: (payload) => 
       apiUtils.post(API_ENDPOINTS.auth.email.verify, payload)
   });

// Resend Email OTP 
export const useResendEmailOtp = () => 
    useMutation<ResendEmailOTPResponse, unknown, ResendEmailOTPRequest>({
      mutationFn: (payload) => 
        apiUtils.post(API_ENDPOINTS.auth.email.resendOtp, payload),
    });


// Phone Verification
export const useResendPhoneOtp = () => 
    useMutation<ResendPhoneOTPResponse, unknown, ResendPhoneOTPRequest>({
      mutationFn: (payload) => 
        apiUtils.post(API_ENDPOINTS.auth.phone.resendOtp, payload),
    });


export const useVerifyPhone = () => 
   useMutation<VerifyPhoneResponse, unknown, VerifyPhoneRequest>({
     mutationFn: (payload) => 
       apiUtils.post(API_ENDPOINTS.auth.phone.verify, payload),
   });


// 2FA
export const useToggle2FA = () => 
   useMutation<Toggle2FAResponse, unknown, Toggle2FARequest>({
      mutationFn: (payload) => 
      apiUtils.post(API_ENDPOINTS.auth.twoFactor.toggle, payload),
});

// Verify 2FA 
export const useVerify2FA = () => 
   useMutation<Verify2FAResponse, unknown, Verify2FARequest>({
     mutationFn: (payload) => 
      apiUtils.post(API_ENDPOINTS.auth.twoFactor.verifyOtp, payload),
});

// Resend 2FA OTP
export const useResend2FA = () => 
   useMutation<Resend2FAResponse, unknown, Resend2FARequest>({
     mutationFn: (payload) => 
       apiUtils.post(API_ENDPOINTS.auth.twoFactor.resendOtp, payload),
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


  export const useForgotPassword = () => 
      useMutation<ForgotPasswordResponse, unknown, ForgotPasswordRequest>({
        mutationFn: (payload) => 
          apiUtils.post(API_ENDPOINTS.auth.password.forgotPassword, payload),
      });

export const useResetPassword = () => 
  useMutation<ResetPasswordResponse, unknown, ResetPasswordRequest>({
     mutationFn: (payload) => {
      const backendPayload = {
        otp: payload.otp,
        gmail: payload.email,
        password: payload.password,
      };
      return apiUtils.post(
        API_ENDPOINTS.auth.password.resetPassword,
        backendPayload
      );
     },
  });

  // Change Password 
  export const useChangePassword = () => 
      useMutation<ChangePasswordResponse, unknown, ChangePasswordRequest>({
        mutationFn: (payload) => 
          apiUtils.post(API_ENDPOINTS.auth.password.changePassword, payload),
      });


// Pin
export const useSetPin = () => 
    useMutation<SetPinResponse, unknown, SetPinRequest>({
      mutationFn: (payload) => 
        apiUtils.put(API_ENDPOINTS.auth.pin.set, payload),
    });


export const useChangePin = () => 
  useMutation<ChangePinResponse, unknown, ChangePinRequest>({
    mutationFn: (payload) => 
      apiUtils.put(API_ENDPOINTS.auth.pin.change,  payload),
  });

export const useResetPin = () =>
  useMutation<PinResponse, unknown, { token: string; new_pin: string }>({
    mutationFn: (payload) =>
      apiUtils.post(API_ENDPOINTS.auth.pin.reset, payload),
  });

