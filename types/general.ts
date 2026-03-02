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

// Banner Types 
export interface Banner {
  _id: string;
  previewImageUrl: string;
  featuredImageUrl: string;
  isActive: boolean;
  creator: string;
  legacyBannerId: string;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

export interface GetBannerResponse {
  success: boolean;
  message: string;
  data: Banner[];
  timestamp: string;
  path: string;
}


export interface FAQ {
  _id: string;
  faqCategoryId: string;
  question: string;
  answer: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

export interface FAQPagination {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
}

export interface GetFAQsResponse {
  success: boolean;
  message: string;
  data: FAQ[];
  pagination: FAQPagination;
  timestamp: string;
  path: string;
}

export interface WalletProvider {
  name: string;
  code: string; // "saveHaven" | "monnify" | "flutterwave"
  logo: string;
  serviceTypeCode: string;
  paymentOptions: string[];
}

// export interface WalletProvider {
//   name: string;
//   logo: string;
//   serviceTypeCode: string;
//   paymentOptions: string[]; 
// }

export interface WalletProvidersResponse {
  success: boolean;
  message: string;
  data: WalletProvider[];
  timestamp: string;
  path: string;
}