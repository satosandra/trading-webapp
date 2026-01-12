export interface WalletBalanceResponse {
  success: boolean;
  message: string;
  data: {
    balance: number;
    transactions: any[];
  };
  timestamp: string;
  path: string;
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
  data: WalletTransaction[];
  meta: {
    page: number;
    per_page: number;
    total: number;
  };
}

export interface FundWalletRequest {
  amount: string;
  provider: string;
  method: "card" | "bank_transfer";
  pin?: string;
}

export interface FundWalletResponse {
  success: boolean;
  message: string;
  data: {
    reference: string;
    amount: number;
    status: string;
    virtualAccount: {
      accountNumber: string;
      bankName: string;
    };
  };
  timestamp: string;
  path: string;
}

export interface WithdrawRequest {
  amount: number;
  bank_account_id: number;
  pin: string;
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
