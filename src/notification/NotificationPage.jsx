import React, { useEffect, useState } from "react";//
import { useFetchWithAuth } from "../utils/fetchWithAuth";//
import { formatDistanceToNow } from "date-fns";//
import { useNavigate } from "react-router-dom";//

const NotificationPage = () => {
  const { fetchWithAuth } = useFetchWithAuth();
  const [notifications, setNotifications] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchNotifications = async () => {
      const response = await fetchWithAuth(`/Notification/user`, {
        method: "GET",
      });
      const data = await response.json();
      setNotifications(data);
    };

    fetchNotifications();
    const interval = setInterval(fetchNotifications, 5000); 

    return () => clearInterval(interval); 
  }, []);

  const handleNotificationClick = (id) => {
    navigate(`/notification/${id}`);
  };

  return (
    <section className="pb-[120px] pt-[150px]">
      <div className="container">
        <h2 className="text-3xl font-bold text-black dark:text-white mb-6">
          Notifications
        </h2>
        <div className="bg-white dark:bg-gray-800 shadow-md rounded-lg p-6">
          {notifications.length === 0 ? (
            <p className="text-gray-500">No notifications available.</p>
          ) : (
            <ul>
              {notifications.map((notification) => (
                <li
                  key={notification.id}
                  className={`p-4 border-b cursor-pointer ${
                    notification.isRead ? "bg-gray-100" : "bg-blue-100"
                  }`}
                  onClick={() => handleNotificationClick(notification.id)}
                >
                  <div className="flex justify-between items-center">
                    <p className="text-lg font-medium">
                      {notification.senderName}
                    </p>
                    {!notification.isRead && (
                      <span className="text-xs bg-red-500 text-white px-2 py-1 rounded">
                        Unread
                      </span>
                    )}
                  </div>
                  <p className="text-lg font-medium">{notification.message}</p>
                  <p className="text-sm text-gray-500">
                    {formatDistanceToNow(new Date(notification.createdAt))} ago
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
};

export default NotificationPage;
