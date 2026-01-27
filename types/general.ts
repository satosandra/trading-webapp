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

export interface Bank {
  name: string;
  alias: string[];
  routingKey: string;
  logoImage: string | null;
  bankCode: string;
  categoryId: string;
  nubanCode: string;
}

export interface AllBanksResponse {
  success: boolean;
  message: string;
  data: Bank[];
  timestamp: string;
  path: string;
}


export interface Country {
  _id: string;
  id: number;
  name: string;
  iso2: string;
  iso3: string;
  flag: string;
  emoji: string;
  region: string;
}

export interface AllCountriesResponse {
  message: string;
  data: Country[];
}

export interface ImageKitSignatureResponse {
  signature: string;
  expire: number;
  token: string;
  publicKey: string;
}