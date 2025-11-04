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

export interface DeleteBankAccountRequest {
  id: number;
}

export interface DeleteBankAccountResponse {
  message: string;
  // Usually no data field for delete
}
