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


export interface GiftcardTransactionItem {
  _id: string;
  giftCardId: {
    _id: string;
    name: string;
  };
  userId: {
    _id: string;
    email: string;
  };
  reference: string;
  tradeType: "sell" | "buy";
  cardType: "physical" | "ecode" | "virtual";
  cards: string[];
  comment: string;
  bankAccountId: {
    _id: string;
    accountNumber: string;
    accountName: string;
  } | null;
  amount: number;
  quantity: number;
  serviceCharge: number;
  rate: number;
  payableAmount: number;
  groupTag: string;
  status: "pending" | "approved" | "rejected";
  preorder: boolean;
  bankCode: string;
  accountName: string;
  accountNumber: string;
  originalRate: number;
  originalAmount: number;
  meta: {
    cardImages: string[];
  };
  createdAt: string;
  updatedAt: string;
}

export interface GiftcardTransactionListResponse {
  success: boolean;
  message: string;
  data: GiftcardTransactionItem[];
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
  timestamp: string;
  path: string;
}

export interface GiftcardsStatsResponse {
  success: boolean;
  message: string;
  data: {
    totalBuyAmount: number;
    totalBuy: number;
    totalSellAmount: number;
    totalSell: number;
  };
  timestamp: string;
  path: string;
}

export interface GiftcardTransactionDetailRespsonse {
  success: boolean;
  message: string;
  data: {
    _id: string;
    giftCardId: string;
    userId: string;
    reference: string;
    tradeType: "sell" | "buy";
    cardType: "physical" | "ecode" | "virtual";
    cards: string[];
    comment: string;
    bankAccountId: string;
    amount: number;
    quantity: number;
    serviceCharge: number;
    rate: number;
    payableAmount: number;
    balanceBefore: number;
    balanceAfter: number;
    groupTag: string;
    status: "pending" | "approved" | "rejected";
    preorder: boolean;
    bankCode: string;
    accountName: string;
    accountNumber: string;
    originalRate: number;
    originalAmount: number;
    meta: {
      cardImages: string[];
      giftCardName: string;
      giftCardCurrency: string;
    };
    createdAt: string;
    updatedAt: string;
    __v: number;
  };
  timestamp: string;
  path: string;
}