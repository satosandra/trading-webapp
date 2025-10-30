// Types for wallet endpoints

export interface WalletBalanceResponse {
  message: string;
  data: {
    balance: number;
    currency: string;
  };
}

export interface WalletTransaction {
  id: number;
  reference: string;
  type: string;
  amount: number;
  status: string;
  narration?: string;
  created_at: string;
  updated_at: string;
}

export interface WalletTransactionsResponse {
  message: string;
  data: {
    data: WalletTransaction[];
    meta: {
      page: number;
      per_page: number;
      total: number;
    };
  };
}

export interface FundWalletRequest {
  amount: number;
  method?: string;
}

export interface FundWalletResponse {
  message: string;
  data: {
    transaction_reference: string;
    status: string;
  };
}

export interface WithdrawRequest {
  amount: number;
  bank_account_id: number;
  narration?: string;
}

export interface WithdrawResponse {
  message: string;
  data: {
    transaction_reference: string;
    status: string;
  };
}

export interface Beneficiary {
  id: number;
  name: string;
  account_number: string;
  bank_code: string;
  created_at: string;
}

export interface BeneficiariesResponse {
  message: string;
  data: Beneficiary[];
}
