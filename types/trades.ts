// Types for trades endpoints - crypto, giftcard, flight

// --- Crypto ---
export interface CryptoFetchResponse {
  success: boolean;
  message: string;
  data: SingleCrypto[];
  pagination?: {
    total: number;
    page: number;
    limit: number;
  };
}

export interface CryptoNetworkResponse {
  success?: boolean;
  message: string;
  data: CryptoNetwork[];
  timestamp?: string;
  path?: string;
}

export interface SingleCrypto {
 _id: string;
 assetId: string;
 name: string;
 code: string;
 symbol: string;
 icon: string;
 description?: string;
 sellRate: number;
 buyRate: number;
 sellMinAmount: number;
 sellMaxAmount: number;
 buyMinAmount: number;
 buyMaxAmount: number;
 saleTerm: string;
 purchaseTerm: string;
 saleActivated: boolean;
 purchaseActivated: boolean;
 isActive: boolean;
 networks: CryptoNetwork[];
 priority: number;
 tags: string[];
 createdAt: string;
 updatedAt: string;
 __v: number;
 currentPriceNGN?: number;
 currentPriceUSD?: number;
 lastPriceUpdate?: string;
 priceSource: string;
}

export interface CryptoNetwork {
   _id: string;
   networkId: string;
   name: string;
   code: string;
   depositEnabled: boolean;
   withdrawalEnabled: boolean;
   minDepositAmount: number;
   maxDepositAmount: number;
   minWithdrawalAmount: number;
   maxWithdrawalAmount: number;
   networkFee: number;
   confirmationsRequired: number;
   addressPatern: string;
   explorerUrl: string;
   platformDepositAddress: string;
   isActive: boolean;
   priority: number;
   description?: string;
   createdAt: string;
   updatedAt: string;
}

export interface CryptoRateResponse {
  success: boolean;
  message: string;
  data: Array<{
    id: string;
    name: string;
    code: string;
    symbol: string;
    icon: string;
    buyRate: number;
    sellRate: number;
  }>;
  timestamp: string;
  path: string;
}

export interface CryptoBreakdownRequest {
  cryptoId: string;
  cryptoAmount: string;
  tradeType: "buy" | "sell";
  networkId: string;
}
export interface CryptoBreakdownResponse {
  success: boolean;
  message: string;
  data: {
    crypto: {
      id: string;
      name: string;
      code: string;
      icon: string;
    };
    network: {
      networkId: string;
      name: string;
      code: string;
    };
    cryptoAmount: string;
    fiatAmount: number;
    exchangeRate: number;
    serviceFee: number;
    networkFee: number;
    totalAmount: number;
    tradeType: "buy" | "sell";
  };
}


export interface CryptoSellRequest {
  cryptoId: string;
  cryptoAmount: string;
  networkId: string;
  bankAccountId?: string;
  pin: string;
  proof?: string;
}

export interface CryptoBuyRequest {
  cryptoId: string;
  cryptoAmount: string;
  walletAddress: string;
  networkId: string;
  pin: string;
}

export interface CryptoTradeRequest {
  action: "buy" | "sell";
  currency: string;
  amount: number;
  address: string;
  proof?: string;
}
export interface CryptoTradeResponse {
 success: boolean;
 message: string;
 data: {
  _id: string;
  cryptoId: string;
  userId: string;
  reference: string;
  tradeType: "buy" | "sell";

  // Network details 
  network: {
    networkId: string;
    code: string;
    name: string;
    confirmationRequired: number;
    explorerUrl: string;
    _id: string;
  };

  // Wallet information 
  walletAddress: string;

  // Amount details 
  cryptoAmount: number;
  fiatAmount: number;
  exchangeRate: number;
  serviceFee: number;
  networkFee: number;
  totalAmount: number;

  // Transaction Status 
  status: "pending" | "processing" | "completed" | "failed" | "cancelled";
  retryCount: number;

  // Bank details (for sell trasactions) 
  bankAccountId?: string;

  crypto: {
    name: string;
    code: string;
    icon: string;
  };

  // Breakdown details 
  breakdown: {
    crypto: {
      id: string;
      name: string;
      code: string;
      icon: string;
    };
    network: {
      networkId: string;
      name: string;
      code: string;
    };
    cryptoAmount: string;
    fiatAmount: number;
    exchangeRate: number;
    serviceFee: number;
    networkFee: number;
    totalAmount: number;
    tradeType: "buy" | "sell";
  };

  // Timestamps 
  createdAt: string;
  updatedAt: string;
  __v: number;
 };
 timestamp: string;
 path: string;
}
export interface CryptoMarkTransferredRequest {
  trade_id: string;
  tx_hash: string;
}

// --- Giftcard ---
export interface GiftcardCategory {
  _id: string;
  providerId: string | null;
  name: string;
  icon: string;
  countries: Array<{
    _id: string;
    name: string;
    iso2: string;
    iso3: string;
    flag: string;
  }>;
  isGlobal: boolean;
  transactionType: string;
  saleTerm: string;
  saleActivated: boolean;
  purchaseActivated: boolean;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}
export interface GiftcardRate {
  id: number;
  name: string;
  rate: number;
}

export interface GiftcardByType {
  _id: string;
  countryId: {
    _id: string;
    name: string;
    iso2: string;
    currency: string;
    flag: string;
  };
  categoryId: {
    _id: string;
    providerId: string | null;
    name: string;
    icon: string;
  };
  name: string;
  type: "sell" | "buy";
  sellRate: number;
  sellMinAmount: number;
  sellMaxAmount: number;
  buyMinAmount: number;
  buyMaxAmount: number;
  priceList: any[];
  ngnPriceList: any[];
  saleActivated: boolean;
  purchaseActivated: boolean;
  commissionType: string;
  commissionValue: number;
  isActive: boolean;
  productId: string;
  createdAt: string;
  updatedAt: string;
  _v: number;
}

export interface GiftcardsByTypeResponse {
  success: boolean;
  message: string;
  data: GiftcardByType[];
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
export interface Giftcard {
  id: number;
  name: string;
  category_id: number;
  logo: string;
  rate: number;
}
export interface GiftcardBreakdownRequest {
 giftCardId: string;
 quantity: string;
 amount: number;
 tradeType: "buy" | "sell";
}
export interface GiftcardBreakdownResponse {
   message: string;
   data: {
    rate: number;
    exchangeRate: number;
    totalNGN: number;
    giftCardAmount: number;
    serviceFee: number;
    totalAmount: number;
    amountInNaira: number;
   };
}
export interface GiftcardTradeRequest {
  giftCardId: string;
  amount: string;
  quantity: string;
  cardType: "ecode" | "physical";
  cards: string[];
  pin: string;
  comment?: string;
  bankAccountId?: string;
}
export interface GiftcardTradeResponse {
  message: string;
  data: {
    trade_id: string;
    status: string;
    details: any;
  };
}

export interface BuyGiftcardRequest {
  giftCardId: string;
  amount: string;
  quantity: string;
  pin: string;
}

export interface BuyGiftcardResponse {
  message: string;
  data: {
    id: string;
    reference: string;
    trade_type: "buy";
    card_type: "virtual" | "physical";
    card: string | null;
    pin: string | null;
    comment: string;
    amount: number;
    quantity: number;
    service_charge: number;
    rate: number;
    payable_amount: number;
    group_tag: string;
    status: "approved" | "pending" | "rejected";
    bank_name: string | null;
    account_name: string | null;
    account_number: string | null;
    review_note: string | null;
    review_rate: number | null;
    review_amount: number | null;
    review_proof: string | null;
    created_at: string;
    gift_card: {
      id: number;
      country_id: number;
      product_id: number;
      name: string;
      logo: string;
      denomination_type: string;
      currency: string;
      sender_fee: number;
      min_amount: number | null;
      max_amount: number | null;
      min_amount_ngn: number | null;
      max_amount_ngn: number | null;
      price_list: number[];
      ngn_price_list: number[];
      mapped_price_list: Record<string, number>;
      status: string;
      created_at: string;
      category: {
        id: number;
        name: string;
        icon: string;
        sale_term: string | null;
        purchase_term: string;
        sale_activated: boolean;
        purchase_activated: boolean;
        created_at: string;
      };
    };
  };
}

// --- Flight ---
export interface FlightAirline {
  code: string;
  name: string;
  logo: string;
}
export interface FlightClass {
  code: string;
  name: string;
}
export interface FlightCity {
  id: number;
  name: string;
  full_name: string;
  code: string;
  longitude: number;
  latitude: number;
}
export interface FlightOffer {
  id: string;
  departure_from: string;
  arrival_to: string;
  trip_type: string;
  currency: string;
  price: string;
  price_breakdown: Record<string, string>;
  passengers: any[];
  itineraries: any;
}
export interface FlightOffersResponse {
  message: string;
  data: FlightOffer[];
}
export interface FlightValidateOfferResponse {
  message: string;
  data: FlightOffer;
}
export interface FlightBookRequest {
  offer_id: string;
  passengers: any[];
}
export interface FlightBookResponse {
  message: string;
  data: any;
}
