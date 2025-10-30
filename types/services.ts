// Types for bill payment and service endpoints

// Generic API response
export interface BaseServiceResponse<T = any> {
  message: string;
  data: T;
}

// Airtime
export interface AirtimeProvider {
  id: number;
  name: string;
  code: string;
  logo: string;
}
export interface AirtimeBuyRequest {
  provider_code: string;
  phone: string;
  amount: number;
}
export interface AirtimeBuyResponse {
  message: string;
  data: {
    transaction_reference: string;
    status: string;
  };
}

// Betting
export interface BettingProvider {
  id: number;
  name: string;
  code: string;
  logo: string;
}
export interface BettingVerifyWalletRequest {
  provider_code: string;
  wallet_no: string;
}
export interface BettingFundWalletRequest {
  provider_code: string;
  wallet_no: string;
  amount: number;
}

// Data
export interface DataProvider {
  id: number;
  name: string;
  code: string;
  logo: string;
}
export interface DataPlan {
  plan_id: string;
  provider_code: string;
  name: string;
  amount: number;
}
export interface DataBuyRequest {
  provider_code: string;
  phone: string;
  plan_id: string;
}
export interface DataBuyResponse {
  message: string;
  data: {
    transaction_reference: string;
    status: string;
  };
}

// Education
export interface EducationProvider {
  id: number;
  name: string;
  code: string;
  logo: string;
}
export interface EducationProduct {
  id: string;
  provider_code: string;
  product_name: string;
  amount: number;
}
export interface EducationBuyPinRequest {
  provider_code: string;
  product_id: string;
  candidate: string;
}

// Electricity
export interface ElectricityProvider {
  id: number;
  name: string;
  code: string;
  logo: string;
}
export interface ElectricityBuyUnitRequest {
  provider_code: string;
  meter_no: string;
  amount: number;
}

// TV
export interface TVProvider {
  id: number;
  name: string;
  code: string;
  logo: string;
}
export interface TVProduct {
  id: string;
  provider_code: string;
  name: string;
  amount: number;
}
export interface TVSubscribeRequest {
  provider_code: string;
  smartcard_no: string;
  product_id: string;
}

// International Airtime & Data types can reuse provider/country/plan style types above
export interface ForeignCountry {
  code: string;
  name: string;
}

export interface InternationalAirtimeBuyRequest {
  country_code: string;
  provider_code: string;
  phone: string;
  amount: number;
}

export interface InternationalDataBuyRequest {
  country_code: string;
  provider_code: string;
  phone: string;
  plan_id: string;
}
