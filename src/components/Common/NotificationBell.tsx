import React from 'react';
import { useNotifications } from '../../hooks/useNotifications';

const NotificationBell: React.FC<{ userId: number }> = ({ userId }) => {
  const notifications = useNotifications(userId);

  return (
    <div className="relative">
      <button className="bg-gray-200 p-2">🔔</button>
      {notifications.length > 0 && <span className="bg-red-500 text-white rounded-full px-2">{notifications.length}</span>}
    </div>
  );
};

export default NotificationBell;