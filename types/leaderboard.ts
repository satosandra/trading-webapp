// Types for leaderboard endpoint

export interface LeaderboardUser {
  avatar: string;
  crypto_amount: number;
  email: string;
  firstname: string;
  id: number;
  lastname: string;
  total_gift_card_amount: number;
  total_service_amount: number;
  total_trade_volume: number;
}

export interface LeaderboardResponse {
  message: string;
  data: LeaderboardUser[];
  meta: {
    page: number;
    per_page: number;
    total: number;
    me: {
      rank: number;
      trade_count: number;
      total_trade_volume: number;
      this_month_trade_count: number;
      this_month_trade_amount: number;
      total_giftcard_bought_count: number;
      total_giftcard_bought_amount: number;
      total_giftcard_sold_count: number;
      total_giftcard_sold_amount: number;
    };
  };
}
