import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

export type AppNotification = {
  id: string;
  title: string;
  message: string;
  createdAt: string; // ISO
  read: boolean;
};

export type Toast = {
  id: string;
  title?: string;
  message: string;
  variant?: "success" | "info" | "warning" | "error";
};

type NotificationContextValue = {
  notifications: AppNotification[];
  unreadCount: number;
  addNotification: (n: Omit<AppNotification, "id" | "createdAt" | "read"> & { read?: boolean }) => void;
  markRead: (id: string) => void;
  markAllRead: () => void;
  clearAll: () => void;

  toasts: Toast[];
  pushToast: (t: Omit<Toast, "id"> & { timeoutMs?: number }) => void;
  removeToast: (id: string) => void;
};

const NotificationContext = createContext<NotificationContextValue | null>(null);

const STORAGE_KEY = "careerbridge.notifications";

function safeParse(raw: string | null): AppNotification[] {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw) as AppNotification[];
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((n) => !!n && typeof n.id === "string");
  } catch {
    return [];
  }
}

export function NotificationProvider({ children }: { children: React.ReactNode }) {
  const [notifications, setNotifications] = useState<AppNotification[]>([]);
  const [toasts, setToasts] = useState<Toast[]>([]);

  useEffect(() => {
    setNotifications(safeParse(localStorage.getItem(STORAGE_KEY)));
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(notifications));
    } catch {
      // ignore
    }
  }, [notifications]);

  const value = useMemo<NotificationContextValue>(() => {
    const unreadCount = notifications.filter((n) => !n.read).length;

    return {
      notifications,
      unreadCount,
      addNotification: ({ title, message, read }) => {
        const n: AppNotification = {
          id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
          title,
          message,
          createdAt: new Date().toISOString(),
          read: read ?? false,
        };
        setNotifications((prev) => [n, ...prev].slice(0, 100));
      },
      markRead: (id) => setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n))),
      markAllRead: () => setNotifications((prev) => prev.map((n) => ({ ...n, read: true }))),
      clearAll: () => setNotifications([]),

      toasts,
      pushToast: ({ title, message, variant, timeoutMs }) => {
        const id = `${Date.now()}-${Math.random().toString(16).slice(2)}`;
        const toast: Toast = { id, title, message, variant };
        setToasts((prev) => [toast, ...prev]);
        const ms = timeoutMs ?? 3200;
        window.setTimeout(() => {
          setToasts((prev) => prev.filter((t) => t.id !== id));
        }, ms);
      },
      removeToast: (id) => setToasts((prev) => prev.filter((t) => t.id !== id)),
    };
  }, [notifications, toasts]);

  return <NotificationContext.Provider value={value}>{children}</NotificationContext.Provider>;
}

export function useNotifications() {
  const ctx = useContext(NotificationContext);
  if (!ctx) throw new Error("useNotifications must be used within NotificationProvider");
  return ctx;
}
