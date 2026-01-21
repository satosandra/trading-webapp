// Types for trades endpoints - crypto, giftcard, flight

// --- Crypto ---
export interface CryptoFetchResponse {
  message: string;
  data: SingleCrypto[];
}

export interface CryptoNetworkResponse {
  message: string;
  data: CryptoNetwork[];
}

export interface SingleCrypto {
  id: number;
  name: string;
  code: string;
  icon: string;
  sell_rate: number;
  buy_rate: number;
  sell_min_amount: number;
  sell_max_amount: number;
  buy_min_amount: number;
  buy_max_amount: number;
  networks: CryptoNetwork[];
  created_at: string;
}

export interface CryptoNetwork {
  id: string;
  name: string;
  wallet_address: string;
}

export interface CryptoRateResponse {
  message: string;
  data: {
    from: string;
    to: string;
    rate: number;
  };
}

export interface CryptoBreakdownRequest {
  action: "buy" | "sell";
  currency: string;
  amount: number;
}
export interface CryptoBreakdownResponse {
  message: string;
  data: {
    amount: number;
    fees: number;
    total: number;
    rate: number;
    payout_address?: string;
    receive_address?: string;
    expires_at: string;
  };
}
export interface CryptoTradeRequest {
  action: "buy" | "sell";
  currency: string;
  amount: number;
  address: string;
  proof?: string;
}
export interface CryptoTradeResponse {
  message: string;
  data: {
    trade_id: string;
    status: string;
    details: any;
  };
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
 amount: string;
 tradeType: "buy" | "sell";
}
export interface GiftcardBreakdownResponse {
   message: string;
   data: {
    rate: number;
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
  bankAccountId: string;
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
