import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiUtils } from "@/lib/api";
import { API_ENDPOINTS } from "@/lib/urls";
import {
  NotificationListResponse,
  NotificationDetailResponse,
  MarkNotificationResponse,
} from "@/types/notification";

// Fetch all notifications
export const useGetNotifications = (params?: Record<string, any>) => {
  const queryString = params
    ? `?${new URLSearchParams(params).toString()}`
    : "";

  return useQuery<NotificationListResponse>({
    queryKey: ["notifications", params],
    queryFn: () =>
      apiUtils.get(`${API_ENDPOINTS.notifications.get}${queryString}`),
  });
};

// Fetch notification details by id
export const useGetNotificationDetails = (id: string) => {
  return useQuery<NotificationDetailResponse>({
    queryKey: ["notification", id],
    queryFn: () =>
      apiUtils.getWithParams(API_ENDPOINTS.notifications.view, {
        id: String(id),
      }),
    enabled: !!id,
  });
};

// Mark notification as read
export const useMarkNotificationAsRead = () => {
  const queryClient = useQueryClient();
  return useMutation<MarkNotificationResponse, unknown, { id: number }>({
    mutationFn: ({ id }) =>
      apiUtils.put(API_ENDPOINTS.notifications.markAsRead, { id }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notifications"] });
    },
  });
};

// Mark notification as unread
export const useMarkNotificationAsUnread = () => {
  const queryClient = useQueryClient();
  return useMutation<MarkNotificationResponse, unknown, { id: number }>({
    mutationFn: ({ id }) =>
      apiUtils.put(API_ENDPOINTS.notifications.markAsUnread, { id }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notifications"] });
    },
  });
};
