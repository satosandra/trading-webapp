// Types for transactions API: crypto, giftcard, services

export interface TransactionItem {
  id: string | number;
  reference: string;
  amount: number;
  direction: "DEBIT" | "CREDIT";
  type: string;
  status: "success" | "processing" | "failed" | "pending";
  purpose: string;
  provider: string;
  description: string;
  balanceBefore: number;
  balanceAfter: number;
  createdAt: string;
  updatedAt: string;
  metadata?: Record<string, any>;
}

export interface TransactionListResponse {
  success: boolean;
  message: string;
  data: {
    data: TransactionItem[];
    total: number;
    page: number;
    limit: number;
    totalPage: number;
  };
  timestamp: string;
  path: string;
}

export interface TransactionDetailResponse {
  message: string;
  data: TransactionItem & Record<string, any>;
}
