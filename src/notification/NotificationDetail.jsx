import React, { useEffect, useState } from "react";//
import { useParams, useNavigate } from "react-router-dom";//
import { useFetchWithAuth } from "../utils/fetchWithAuth";//
import { toast } from "react-toastify";//

const NotificationDetail = () => {
  const { id } = useParams();
  const { fetchWithAuth } = useFetchWithAuth();
  const [notification, setNotification] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchNotificationDetail = async () => {
      const response = await fetchWithAuth(`/Notification/${id}`, { method: "GET" });
      const data = await response.json();
      setNotification(data);

      // Sayfa açıldığında bildirimi okundu olarak işaretle
      await fetchWithAuth(`/Notification/mark-as-read/${id}`, { method: "POST" });
    };

    fetchNotificationDetail();
  }, [id]);

  const handleReject = async () => {
    await fetchWithAuth(`/Notification/reject/${id}`, { method: "POST" });
    navigate("/notifications"); 
  };

  const handleAccept = async () => {
   const response =  await fetchWithAuth(`/Notification/accept/${id}`, { method: "POST" });
    navigate("/notifications");

   const result = await response.json();

   if(!result){
    toast.error("Bu startupun basqa investoru var")
    handleReject();
   }
  };



  if (!notification) {
    return <p className="text-gray-500">Loading...</p>;
  }

  return (
    <section className="pb-[120px] pt-[150px]">
      <div className="container">
        <div className="bg-white dark:bg-gray-800 shadow-md rounded-lg p-6">
          <h2 className="text-2xl font-bold text-black dark:text-white mb-4">
            {notification.senderName}
          </h2>
          <p className="text-lg">{notification.message}</p>

          {(notification.type === 0 || notification.type === 5) && (
            <div className="mt-4">
              <button
                className="bg-green-500 text-white px-4 py-2 rounded mr-2"
                onClick={handleAccept}
              >
                Accept
              </button>
              <button
                className="bg-red-500 text-white px-4 py-2 rounded"
                onClick={handleReject}
              >
                Reject
              </button>
            </div>
          )}
          {
            notification.type === 1 && (
              <>
              <h4>
                Request accepted
              </h4>
              </>
            )
          }
            {
            notification.type === 2 && (
              <>
              <h4>
                Request rejected
              </h4>
              </>
            )
          }
        </div>
      </div>
    </section>
  );
};

export default NotificationDetail;
