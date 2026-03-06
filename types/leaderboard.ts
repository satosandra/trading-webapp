export interface LeaderboardEntry {
  rank: number;
  user: {
    id: string;
    firstname: string;
    lastname: string;
    email: string;
    phone?: string;
    username?: string;
  };
  totalAmount: number;
  transactionCount: number;
  lastTransactionAt: string;
}


export interface LeaderboardResponse {
  success: boolean;
  message: string;
  data: {
    type: string;
    period: string;
    periodKey: string;
    entries: LeaderboardEntry[];
    lastUpdated: string;
  };
  timestamp: string;
  path: string;
}


export interface UserRankResponse {
  success: boolean;
  message: string;
  data: {
    ranked: boolean;
    rank?: number;
    totalAmount?: number;
    transactionCount?: number;
    lastTransactionAt?: string;
    type?: string;
    period?: string;
    message?: string;
  };
  timestamp: string;
  path: string;
}