// Types for notifications API

export interface Notification {
  title: string;
  message: string;
  read: boolean;
  date: string;
  time: string;
  id: string;

  // id: number;
  // user_id: number;
  // type: string;
  // data: Record<string, any>;
  // read_at: string | null;
  // created_at: string;
  // updated_at: string;
}

export interface Paginated<T> {
  data: T[];
  meta: {
    page: number;
    per_page: number;
    total: number;
  };
}

export interface NotificationListResponse {
  message: string;
  data: Notification[];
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
  // optional updated notification
  data?: Notification;
}
