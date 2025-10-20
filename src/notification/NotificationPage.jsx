import React, { useEffect, useState } from "react";//
import { useFetchWithAuth } from "../utils/fetchWithAuth";//
import { formatDistanceToNow } from "date-fns";//
import { useNavigate } from "react-router-dom";//
import { toast } from "react-toastify";

const NotificationPage = () => {
  const { fetchWithAuth } = useFetchWithAuth();
  const [notifications, setNotifications] = useState([]);
  const [userId,setUserId] = useState();
  const navigate = useNavigate();

    const fetchNotifications = async () => {
      const response = await fetchWithAuth(`/Notification/user`, {
        method: "GET",
      });
      const data = await response.json();
      setNotifications(data);
    };

  // useEffect(() => {
  
  //   fetchNotifications();
  //   // const interval = setInterval(fetchNotifications, 5000); 

  //   // return () => clearInterval(interval); 
  // }, []);

    
  useEffect(()=>{
    const id = localStorage.getItem("UserId");
    setUserId(id);

    fetchNotifications();
  },[])


  const handleNotificationClick = (id) => {
    navigate(`/notification/${id}`);
  };

    const handleMarkAllAsRead = async () => {
    try {
      const response = await fetchWithAuth(`/Notification/mark-as-read-all?userId=${userId}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) throw new Error("Failed to mark all as read");

      toast.success("All notifications marked as read ✅");
      fetchNotifications(); // yeniləyirik
    } catch (error) {
      console.error(error);
      toast.error("Error while marking all as read");
    }
  };

  return (
     <section className="pb-[120px] pt-[150px]">
      <div className="container">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-bold text-black dark:text-white">
            Notifications
          </h2>

          {notifications.length > 0 && (
            <button
              onClick={handleMarkAllAsRead}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition"
            >
              Mark all as read
            </button>
          )}
        </div>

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
