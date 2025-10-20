import { useEffect, useState } from 'react';
import { useWebSocket } from './useWebSocket';

export const useNotifications = (userId: number) => {
  const [notifications, setNotifications] = useState<string[]>([]);
  useWebSocket(undefined, (msg) => {
    setNotifications((prev) => [...prev, msg]);
  });

  useEffect(() => {
    // Subscribe to /topic/notifications/{userId} in useWebSocket
  }, [userId]);

  return notifications;
};