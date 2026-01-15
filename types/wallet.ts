import { TransactionItem } from "./transactions";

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
  success: boolean;
  message: string;
  data: {
    data: TransactionItem[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
  timestamp: string;
  path: string;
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
  bankAccountId: string;
  provider?: string;
  pin: string;
}

export interface WithdrawResponse {
  success: boolean;
  message: string;
  data: {
    sourceId: string;
    reference: string;
    amount: number;
    direction: string;
    type: string;
    provider: string;
    purpose: string;
    status: string;
    meta: {
      accountNumber: string;
      accountName: string;
      bankName: string;
      bankCode: string;
    };
    _id: string;
    createdAt: string;
    updatedAt: string;
  };
  timestamp: string;
  path: string;
}

export interface withdrawToBankRequest {
  amount: number;
  bankCode: string;
  accountNumber: string;
  accountName: string;
  pin: string;
}


export interface WithdrawToBankResponse {
  success: boolean;
  message: string;
  data: {
    sourceId: string;
    reference: string;
    amount: number;
    direction: string;
    type: string;
    provider: string;
    purpose: string;
    status: string;
    meta: {
      accountName: string;
      accountNumber: string;
      bankName: string;
      bankCode: string;
    };
    _id: string;
    createdAt: string;
    updatedAt: string;
  };
  timestamp: string;
  path: string;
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
