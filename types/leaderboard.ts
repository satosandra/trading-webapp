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
}
