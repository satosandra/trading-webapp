// Types for authentication endpoints (register, login, email/phone verification, 2fa, password, pin)

import { AuthUser } from "./user";

export interface RegisterRequest {
  firstname: string;
  lastname: string;
  email: string;
  password: string;
  referralCode?: string;
}
export interface RegisterResponse {
  success: boolean;
  message: string;
  data: {
    message: string;
  };
  timestamp: string;
  path: string;
}

export interface LoginRequest {
  email: string;
  password: string;
  rememberMe?: boolean;
}
export interface LoginResponse {
  success: boolean;
  message: string;
  data: {
    user: AuthUser;
    accessToken: string;
    refreshToken: string;
  };
  timestamp: string;
  path: string;
}

// Google Auth 
export interface GoogleAuthRequest {
  googleIdToken: string;
  fcmToken?: string;
}


export interface GoogleAuthResponse {
  success: boolean;
  message: string;
  data: {
    user: AuthUser;
    accessToken: string;
    refreshToken: string;
    isNewUser?: boolean;
  };
  timestamp: string;
  path: string;
}

// Email Verification 
export interface VerifyEmailRequest {
  otp: string;
  email: string;
}

export interface VerifyEmailResponse {
  success: boolean;
  message: string;
  data: {
    user: AuthUser;
    accessToken: string;
    refreshToken: string;
  };
  timestamp: string;
  path: string;
}

// Resend Email OTP
export interface ResendEmailOTPRequest {
  email: string;
}

export interface ResendEmailOTPResponse {
  success: boolean;
  message: string;
  timestamp: string;
  path: string;
}

// Forgot Password 
export interface ForgotPasswordRequest {
  email: string;
}

export interface ForgotPasswordResponse {
  success: boolean;
  message: string;
  data: null;
  timestamp: string;
  path: string;
}

// Reset Password 
export interface ResetPasswordRequest {
  otp: string;
  email: string;
  password: string;
}

export interface ResetPasswordResponse {
  success: boolean;
  message: string;
  data: null;
  timestamp: string;
  path: string;
}

// Change Password 
export interface ChangePasswordRequest {
  oldPassword: string;
  newPassword: string;
}

export interface ChangePasswordResponse {
  success: boolean;
  message: string;
  data: null;
  timestamp: string;
  path: string;
}

export interface LogoutResponse {
  success: boolean;
  message: string;
  data: null;
  timestamp: string;
  path: string;
}

// Resend Phone OTP
export interface ResendPhoneOTPRequest {
  phone: string | undefined;
  phoneCode: string | undefined;
}

export interface ResendPhoneOTPResponse {
  success: boolean;
  message: string;
  data: null;
  timestamp: string;
  path: string;
}


// Verify Phone 
export interface VerifyPhoneRequest {
  phone: string | undefined;
  otp: string | undefined;
}

export interface VerifyPhoneResponse {
  success: boolean;
  message: string;
  data: {
    user: AuthUser;
  };
  timestamp: string;
  path: string;
}


// Set Pin 
export interface SetPinRequest {
  pin: string;
}

export interface SetPinResponse {
  success: boolean;
  message: string;
  data: null;
  timestamp: string;
  path: string;
}


export interface OTPRequest {
  token: string;
}
export interface OTPResponse {
  message: string;
  data: {
    verified: boolean;
  };
}

export interface ResendOTPResponse {
  success: boolean;
  message: string;
}

export interface PinRequest {
  pin: string;
}
export interface PinResponse {
  success: boolean;
  message: string;
  data?: any;
}

// Change Pin 
export interface ChangePinRequest {
  oldPin: string;
  newPin: string;
}

export interface ChangePinResponse {
  success: boolean;
  message: string;
  data: null;
  timestamp: string;
  path: string;
}

export interface Toggle2FARequest {
  enable: boolean;
  otp?: string;
}

export interface Toggle2FAResponse {
  success: boolean;
  message: string;
  data: {
    user: AuthUser
  } | null;
  timestamp: string;
  path: string;
}

// Verify 2FA
export interface Verify2FARequest {
  email: string;
  otp: string;
}

export interface Verify2FAResponse {
  success: boolean;
  message: string;
  data: {
    user: AuthUser;
    accessToken: string;
    refreshToken: string;
  };
  timestamp: string;
  path: string;
}

// Resend 2FA OTP 
export interface Resend2FARequest {
  email: string;
}

export interface Resend2FAResponse {
  success: boolean;
  message: string;
  data: null;
  timestamp: string;
  path: string;
}