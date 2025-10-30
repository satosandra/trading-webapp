// Types for leaderboard endpoint

export interface LeaderboardUser {
  id: string;
  username: string;
  rank: number;
  points: number;
  avatar?: string;
}

export interface LeaderboardResponse {
  message: string;
  data: LeaderboardUser[];
}
