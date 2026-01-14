export interface WalletBalanceResponse {
   success: boolean;
   message: string;
   data: {
    id: string;
    userId: string;
    type: string;
    balance: number;
    createdAt: string;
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
  method: "card" | "bank_transfer" | "virtual";
}

export interface FundWalletResponse {
  success: boolean;
  message: string;
  data: {
    reference: string;
    amount: string;
    serviceCharge: number;
    amountYouWillReceive: number;
    provider: string;
    paymentDetails: {
      method: string;
      paymentUrl?: string;
      accountNumber?: string;
      accountName?: string;
      bankName?: string;
      bankCode?: string;
      expiresAt: string;
      reference: string;
    };
    chargeInfo: {
      serviceCharge: number;
      chargeType: string;
      chargeValue: number;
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
