import { useQuery } from "@tanstack/react-query";
import { apiUtils } from "@/lib/api";
import { API_ENDPOINTS } from "@/lib/urls";
import { LeaderboardResponse } from "@/types/leaderboard";

export const useGetLeaderboard = () =>
  useQuery<LeaderboardResponse>({
    queryKey: ["leaderboard"],
    queryFn: () => apiUtils.get(API_ENDPOINTS.leaderboard.get),
  });
