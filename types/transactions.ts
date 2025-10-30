// Types for transactions API: crypto, giftcard, services

export interface TransactionItem {
  id: string | number;
  reference: string;
  type: string;
  amount: number;
  status: string;
  created_at: string;
  updated_at: string;
}

export interface TransactionListResponse {
  message: string;
  data: {
    data: TransactionItem[];
    meta: {
      page: number;
      per_page: number;
      total: number;
    };
  };
}

export interface TransactionDetailResponse {
  message: string;
  data: TransactionItem & Record<string, any>;
}
