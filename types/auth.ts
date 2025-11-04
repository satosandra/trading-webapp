// Types for authentication endpoints (register, login, email/phone verification, 2fa, password, pin)

export interface RegisterRequest {
  firstname: string;
  lastname: string;
  email: string;
  username: string;
  phone_code: string;
  ref_code: string;
  phone: string;
  password: string;
}
export interface RegisterResponse {
  message: string;
  data: any;
}

export interface LoginRequest {
  email: string;
  password: string;
}
export interface LoginResponse {
  message: string;
  data: {
    token: string;
    refresh_token: string;
    user: any;
  };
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
  message: string;
}

export interface ChangePasswordRequest {
  old_password: string;
  password: string;
}
export interface ChangePasswordResponse {
  message: string;
}

export interface PinRequest {
  pin: string;
}
export interface PinResponse {
  message: string;
  data?: any;
}

export interface Toggle2FAResponse {
  message: string;
  data: {
    enabled: boolean;
  };
}
