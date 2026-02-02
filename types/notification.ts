// Types for notifications API

export interface Notification {
  _id: string;
  type: string;
  notifiableType: string;
  notifiableId: string;
  title: string;
  message: string;
  data: Record<string, any>;
  read: boolean;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

export interface NotificationListResponse {
  success: boolean;
  message: string;
  data: Notification[];
  pagination: {
    total: number;
    page: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
  timestamp: string;
  path: string;
};

export interface NotificationDetailResponse { 
  success: boolean;
  message: string;
  data: Notification;
}

export interface Paginated<T> {
  data: T[];
  meta: {
    page: number;
    per_page: number;
    total: number;
  };
}

export interface NotificationDetailResponse {
  message: string;
  data: Notification;
}

export interface MarkNotificationResponse {
  message: string;
  data?: Notification;
}
