// Types for bank accounts endpoints

export interface UserBankAccount {
  id: number;
  bank_name: string;
  bank_id: string;
  account_number: string;
  account_name: string;
  status: string;
  created_at: string;
  updated_at: string;
  avatar_url?: string;
}

export interface UserBankAccountsResponse {
  message: string;
  data: UserBankAccount[];
}

export interface VerifyBankAccountRequest {
  bank_id: string;
  account_number: string;
}

export interface VerifyBankAccountResponse {
  message: string;
  data: {
    account_number: string;
    account_name: string;
  };
}

export interface AddBankAccountRequest {
  bank_id: string;
  account_number: string;
  account_name: string;
}

export interface AddBankAccountResponse {
  message: string;
  data: UserBankAccount;
}

export interface SavedBankAccount {
  _id: string;
  userId: string;
  bankCode: string;
  accountNumber: string;
  accountName: string;
  bankName: string;
  isDefault: boolean;
  createdAt: string;
  updatedAt: string;
  __v: number;
  avatar_url?: string;
}

export interface SaveBankAccountRequest {
  bankCode: string;
  accountNumber: string;
  accountName: string;
}

export interface SaveBankAccountResponse {
  success: boolean;
  message: string;
  data: SavedBankAccount[];
  timestamp: string;
  path: string;
}

export interface VerifyBankRequest {
  bankCode: string;
  accountNumber: string;
}

export interface VerifyBankResponse {
  success: boolean;
  message: string;
  data: {
    accountNumber: string;
    accountName: string;
    bankCode: string;
  };
  timestamp: string;
  path: string;
}

export interface DeleteBankAccountRequest {
  id: string;
}

export interface DeleteBankAccountResponse {
  message: string;
  // Usually no data field for delete
}
