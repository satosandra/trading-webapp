import { useQuery } from "@tanstack/react-query";
import { apiUtils } from "@/lib/api";
import { API_ENDPOINTS } from "@/lib/urls";
import { LeaderboardResponse, UserRankResponse } from "@/types/leaderboard";

export const useGetLeaderboard = (limit: number = 50) => {
  const queryString = `?limit=${limit}`;
  return useQuery<LeaderboardResponse>({
     queryKey: ["leaderboard", limit],
     queryFn: () => apiUtils.get(`${API_ENDPOINTS.leaderboard.get}${queryString}`),
  });
};

export const useGetUserRank = (type?: string) => {
  const queryString = type ? `?type=${type}` : "";
  return useQuery<UserRankResponse>({
     queryKey: ["user-rank", type],
     queryFn: () => apiUtils.get(`${API_ENDPOINTS.leaderboard.myRank}${queryString}`),
  });
};