// Types for general endpoints (virtual account providers)

export interface PaymentOption {
  name: string;
  code: string;
  logo: string;
}

export interface VirtualAccountProvider {
  name: string;
  logo: string;
  payment_options: PaymentOption[];
}

export interface VirtualAccountProvidersResponse {
  message: string;
  data: VirtualAccountProvider[];
}

export interface UsernameCheckResponse {
  message: string;
  data: {
    available: boolean;
  };
}

export interface AllBanksResponse {
  message: string;
  data: Bank[];
}

export interface Bank {
  id: string;
  name: string;
  code: string;
  icon: string;
}
