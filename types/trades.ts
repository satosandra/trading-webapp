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
  id: number;
  name: string;
  slug: string;
  logo: string;
}
export interface GiftcardRate {
  id: number;
  name: string;
  rate: number;
}
export interface Giftcard {
  id: number;
  name: string;
  category_id: number;
  logo: string;
  rate: number;
}
export interface GiftcardBreakdownRequest {
  card_id: number;
  amount: number;
  action: "buy" | "sell";
}
export interface GiftcardBreakdownResponse {
  message: string;
  data: {
    card_id: number;
    amount: number;
    fees: number;
    total: number;
    rate: number;
    expires_at: string;
  };
}
export interface GiftcardTradeRequest {
  card_id: number;
  amount: number;
  action: "buy" | "sell";
  proof?: string;
}
export interface GiftcardTradeResponse {
  message: string;
  data: {
    trade_id: string;
    status: string;
    details: any;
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
