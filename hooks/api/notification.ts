import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiUtils } from "@/lib/api";
import { API_ENDPOINTS } from "@/lib/urls";
import {
  NotificationListResponse,
  NotificationDetailResponse,
  MarkNotificationResponse,
} from "@/types/notification";
import { popup } from "../custom-toast";

// Fetch all notifications
export const useGetNotifications = (page = 1, limit = 10) => {
  return useQuery<NotificationListResponse>({
     queryKey: ["notifications", page, limit],
     queryFn: () => 
       apiUtils.get(`${API_ENDPOINTS.notifications.get}?page=${page}&limit=${limit}`),
      refetchInterval: 30000,
      refetchOnWindowFocus: true,
      staleTime: 10000,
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
   return useMutation<MarkNotificationResponse, unknown, { id: string }>({
     mutationFn: ({ id }) => 
       apiUtils.put(
        API_ENDPOINTS.notifications.markAsRead.replace(':id', id),
        {}
       ),
       onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["notifications"] });
        popup.success("Notification marked as read");
       },
       onError: (error: any) => {
        popup.error(error?.response?.data?.message || "Failed to mark notification as read");
       }
   });
};

// Mark notification as unread
export const useMarkNotificationAsUnread = () => {
  const queryClient = useQueryClient();
  return useMutation<MarkNotificationResponse, unknown, { id: string }>({
    mutationFn: ({ id }) => 
      apiUtils.put(
        API_ENDPOINTS.notifications.markAsUnread.replace(':id', id),
        {}
      ),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notifications"] });
      popup.success("Notification marked as unread");
    },
    onError: (error: any) => {
      popup.error(error?.response?.data?.message || "Failed to mark notification as unread");
    },
  });
};


// Mark Notification AsUnread 
export const useMarkAllNotificationsAsRead = () => {
  const queryClient = useQueryClient();
  return useMutation({
     mutationFn: () => 
      apiUtils.put(API_ENDPOINTS.notifications.markAllRead, {}),
     onSuccess: () => {
       queryClient.invalidateQueries({ queryKey: ["notifications"] });
       popup.success("All notifications marked as read");
     },
     onError: (error: any) => {
      popup.error(error?.response?.data?.message || "Failed to mark all notifications as read");
     }
  });
};

// Delete Notification 
export const useDeleteNotification = () => {
  const queryClient = useQueryClient();
  return useMutation<any, unknown, { id: string }>({
     mutationFn: ({ id }) => 
      apiUtils.delete(
        API_ENDPOINTS.notifications.delete.replace(':id', id)
      ),
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["notifications"] });
        popup.success("All notifications marked as read");
      },
      onError: (error: any) => {
        popup.error(error?.response?.data?.message || "Failed to mark all notifications as read");
      }
  });
};

export const useClearAllNotifications = () => {
  const queryClient = useQueryClient();
  return useMutation({
     mutationFn: () => 
      apiUtils.delete(API_ENDPOINTS.notifications.clearAll),
     onSuccess: () => {
       queryClient.invalidateQueries({ queryKey: ["notifications"] });
       popup.success("All notifications cleared");
     },
     onError: (error: any) => {
      popup.error(error?.response?.data?.message || "Failed to clear notifications");
     }
  });
};