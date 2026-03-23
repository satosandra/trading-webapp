// Types for transactions API: crypto, giftcard, services

export interface TransactionItem {
  id: string | number;
  reference: string;
  amount: number;
  reviewAmount?: number | null;
  reviewNote?: string | null;
  direction: "DEBIT" | "CREDIT";
  type: string;
  status: "success" | "processing" | "failed" | "pending";
  purpose: string;
  provider: string;
  description: string;
  displayType?: string;
  metadata?: {
    provider?: string;
    accountNumber?: string;
    accountName?: string;
    bankName?: string;
    bankCode?: string;
    remark?: string;
    chargeInfo?: {
      baseAmount?: number;
      chargeAmount?: number;
      chargeType?: string;
      chargeValue?: number;
      totalDeduction?: number;
    };
    [key: string]: any;
  }
  cardType?: string;
  balanceBefore: number;
  balanceAfter: number;
  iconUrl?: string | null;
  amountUSD?: number | null;
  createdAt: string;
  updatedAt: string;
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
    logo?: string;
    type?: string;
    categoryId?: {
      _id: string;
      name: string;
      icon: string;
    },
    countryId?: {
      _id: string;
      name: string;
      flag: string;
    };
  } | null;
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
  reviewedAmount?: number;
  reviewNote?: string;
  reviewProof?: string;
  reviewedAt?: string;
  reviewedBy?: string;
  transactionId?: string;
  meta: {
    cardImages: string[];
    giftCardName?: string;
    giftCardCurrency?: string;
    chargeInfo?: {
      baseAmount: number;
      totalAmount: number;
      serviceCharge: number;
      chargeType: string;
      chargeValue: number;
    }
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
    userId: string;
    reference: string;
    tradeType: "sell" | "buy";
    cardType: "physical" | "ecode" | "virtual";
    direction: "DEBIT" | "CREDIT";       
    totalDeduction: number;           
     reviewNote?: string;  
    cards: string[];
    comment: string;
    bankAccountId: string;
    amount: number;
    quantity: number;
    serviceCharge: number;
    rate: number;
    payableAmount: number;
    balanceBefore: number;
    reviewedAmount: number;
    balanceAfter: number;
    groupTag: string;
    status: "pending" | "approved" | "rejected";
    preorder: boolean;
    bankCode: string;
    accountName: string;
    accountNumber: string;
    originalRate: number;
    originalAmount: number;
    giftCardId: string | {
      _id: string;
      name: string;
      logo?: string;
      type?: string;
      countryId?: {
        _id: string;
        name: string;
        flag: string;
      }
    };
    meta: {
      cardImages: string[];
      giftCardName: string;
      giftCardCurrency: string;
      processedBy?: string;
      chargeInfo?: {
        baseAmount: number;
        totalAmount: number;
        serviceCharge: number;
        chargeType: string;
        chargeValue: number;
        totalDeduction?: number;
      }
    };
    createdAt: string;
    updatedAt: string;
    __v: number;
  };
  timestamp: string;
  path: string;
}

export interface CryptoTransactionItem {
  _id: string;
  cryptoId: string;
  userId: string;
  transactionId?: string;
  reference: string;
  tradeType: "buy" | "sell";
  network: {
    networkId: string;
    code: string;
    name: string;
    confirmationsRequired: number;
    explorerUrl: string;
    _id: string;
  };
  crypto?: {
     name: string;
     code: string;
     icon: string;
  },
  walletAddress: string;
  cryptoAmount: number;
  fiatAmount: number;
  exchangeRate: number;
  serviceFee: number;
  networkFee: number;
  balanceBefore: number;
  balanceAfter: number;
  totalAmount: number;
  status: "pending" | "approved" | "rejected" | "s.approved";
  proof: string;
  meta: {
    cryptoName: string;
    cryptoCode: string;
    cryptoIcon?: string;
    network: string;
    walletAddress: string;
    serviceCharge: number;
    totalPayout?: number;
    totalDeduction?: number;
  };
  retryCount: number;
  reviewAmount?: number;
  reviewNote: string;
  reviewProof?: string;
  reviewedAt?: string;
  reviewedBy?: string;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

export interface CryptoTransactionListResponse {
  success: boolean;
  message: string;
  data: CryptoTransactionItem[];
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

export interface CryptoTransactionDetailResponse {
  success: boolean;
  message: string;
  data: CryptoTransactionItem;
  timestamp: string;
  path: string;
}

export interface CryptoStatsResponse {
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

// Monthly Volume 
export interface MonthlyVolumeResponse {
  success: boolean;
  message: string;
  data: {
    month: number;
    year: number;
    summary: {
      totalVolume: number;
      buyVolume: number;
      sellVolume: number;
      transactionCount: number;
      previousMonthVolume: number;
      percentageChange: number;
      changeAmount: number;
      trend: "increase" | "decrease" | "stable";
    };
    breakdown: {
      giftcard: {
        totalVolume: number;
        buyVolume: number;
        sellVolume: number;
        transactionCount: number;
      };
      crypto: {
         totalVolume: number;
        buyVolume: number;
        sellVolume: number;
        transactionCount: number;
      };
    };
  };
  timestamp: string;
  path: string;
}

// Yearly Volume 
export interface YearlyVolumeResponse {
  success: boolean;
  message: string;
  data: {
    year: number;
    summary: {
      yearTotal: number;
      yearBuyTotal: number;
      yearSellTotal: number;
      yearTransactionCount: number;
      averageMonthlyVolume: number;
      highestMonth: {
        month: number;
        volume: number;
      };
      lowestMonth: {
        month: number;
        volume: number;
      };
    };
    breakdown: {
      giftCard: {
        yearTotal: number;
        yearBuyTotal: number;
        yearSellTotal: number;
        yearTransactionCount: number;
      };
      crypto: {
        yearTotal: number;
        yearBuyTotal: number;
        yearSellTotal: number;
        yearTransactionCount: number;
      };
    };
    monthyData: Array<{
     month: number;
     totalVolume: number;
     buyVolume: number;
     sellVolume: number;
     transactionCount: number;
     giftCard: {
      totalVolume: number;
      buyVolume: number;
      sellVolume: number;
      transactionCount: number;
     };
     crypto: {
      totalVolume: number;
      buyVolume: number;
      sellVolume: number;
      transactionCount: number;
     };
    }>;
  };
  timestamp: string;
  path: string;
}