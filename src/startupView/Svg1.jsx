import React, { useEffect, useState } from "react";
import jsonData from "../baseUrl.json";//
import DefaultProfilePicture from "@assets/default-profile-picture.png";//
import { Link } from "react-router-dom";//
import { CheckCircle, XCircle } from "lucide-react";//
import { useFetchWithAuth } from "../utils/fetchWithAuth";//
import { toast } from "react-toastify";//
import { useLoading } from "../../LoadingContext";//

const baseUrl = jsonData.url;

const Svg1 = ({ formData, entrepreneur, startupId, startupName }) => {
  const [startDate, setStartDate] = useState("");
  const [image, setImage] = useState(DefaultProfilePicture);
  const [addedToRadar, setAddedToRadar] = useState(false);
  const [portfolioStatus, setPortfolioStatus] = useState("idle");

  const [isRetry, setIsRetry] = useState();
  const [role, setRole] = useState();
  const [profile, setProfile] = useState({});
  const [notificationId, setNotificationId] = useState();
  console.log("Statu",portfolioStatus);
  const { setLoading } = useLoading();

  const { fetchWithAuth } = useFetchWithAuth();

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await fetchWithAuth(`/Profile/get-profile`, {
          method: "GET",
        });
        const result = await response.json();
        setRole(result.role);
        setProfile(result);
      } catch (error) {
        console.error("Failed to fetch profile info:", error);
      }
    };

    fetchProfile();
  }, []);

  useEffect(() => {
    if (formData?.startupStartDate) {
      let date = new Date(formData?.startupStartDate);

      date.setDate(date.getDate() + 1);

      if (!isNaN(date.getTime())) {
        const formattedDate = new Intl.DateTimeFormat("en-GB", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        }).format(date);
        setStartDate(formattedDate);
      } else {
        console.error("Geçersiz tarih formatı:", formData?.startupStartDate);
        setStartDate("Geçersiz Tarih");
      }
    } else {
      setStartDate("Tarih Bulunamadı");
    }
  }, [formData?.startupStartDate]);

  useEffect(() => {
    if (entrepreneur && entrepreneur.profileUrl) {
      setImage(`${baseUrl.slice(0, -4)}/uploads/${entrepreneur.profileUrl}`);
    } else {
      setImage(DefaultProfilePicture);
    }
  }, [formData]);

  useEffect(() => {
    const fetchCheckRadar = async () => {
      const response = await fetchWithAuth(
        `/Radar/check-radar?startupId=${startupId}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      const data = await response.json();

      setAddedToRadar(data);
    };

    fetchCheckRadar();
  }, []);

  useEffect(() => {
    const fetchCheckPortfolio = async () => {
      const response = await fetchWithAuth(
        `/Portfolio/check-portfolio?startupId=${startupId}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      const data = await response.json();

      // setAddedToPortfolio(data);
    };

    fetchCheckPortfolio();
  }, []);

  useEffect(() => {
    const fetchCheckStartupInvestor = async () => {
      const response = await fetchWithAuth(
        `/Portfolio/check-startup-investor?startupId=${startupId}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      const data = await response.text();

      console.log("Data",data);
      if(data === "added")
        setPortfolioStatus("added");
      else if(data === "otherInvestor")
        setPortfolioStatus("Other Investor")
      else setPortfolioStatus("idle")
    };

    fetchCheckStartupInvestor();
  }, []);

  const fetchAddtoRadar = async () => {
    const response = await fetchWithAuth(
      `/Radar/add-startup-to-radar?startupId=${startupId}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
    if (response.ok) {
      setAddedToRadar(true);

      toast.success("Startp added to radar");
    }
  };

  const fetchRemovetoRadar = async () => {
    const response = await fetchWithAuth(
      `/Radar/remove-startup-to-radar?startupId=${startupId}`,
      {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
      }
    );
    if (response.ok) {
      setAddedToRadar(false);

      toast.success("Startp removed to radar");
    }
  };
  const handleClick = () => {
    if (!addedToRadar) {
      fetchAddtoRadar();
    } else fetchRemovetoRadar();
  };

  const handleAddToPortfolio = async () => {
    setIsRetry(true)
    var notificaitonMessage = `Investor ${profile.fullName} wants to add startup to portfolio.`;

    console.log("PORt",portfolioStatus);
    if(portfolioStatus === "added" || portfolioStatus === "Other Investor")
      return;

    try {
      setLoading(true);
      setPortfolioStatus("requesting"); 

      const response = await fetchWithAuth("/Notification/send", {
        method: "POST",
        body: JSON.stringify({
          senderId: profile.id,
          senderName: profile.fullName,
          receiverId: entrepreneur.id,
          receiverName: entrepreneur.fullName,
          type: 0,
          relatedEntityId: startupId,
          relatedEntityName: startupName,
          message: notificaitonMessage,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      const data = await response.json();

      setNotificationId(data.id);
      localStorage.setItem(`notification - ${startupId} - ${profile?.id}`, JSON.stringify(data));
    } catch (error) {
      console.error("Error sending notification:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!startupId || !profile?.id || portfolioStatus == "added" || portfolioStatus== "Other Investor") return; 
  
    const key = `notification - ${startupId} - ${profile?.id}`;
  
    const savedNotification = localStorage.getItem(key);
  
    if (savedNotification) {
      try {
        const parsedNotification = JSON.parse(savedNotification);
        console.log("Çözümlenmiş Bildirim:", parsedNotification);
  
        if (parsedNotification.relatedEntityId === startupId && parsedNotification.senderId === profile?.id) {
          console.log("Notification doğrulandı:", parsedNotification);
  
          if (parsedNotification?.id) {
            setNotificationId(parsedNotification.id);
          }
  
          if (parsedNotification.type !== undefined) {
            switch (parsedNotification.type) {
              case 0:
                setPortfolioStatus("requesting");
                break;
              default:
                break;
            }
          }
        }
      } catch (error) {
        console.error("JSON parse hatası:", error);
      }
    }
  }, [startupId, profile?.id]); 
  console.log("NotifcationId",notificationId);

  useEffect(() => {
    if (!notificationId ) return; 
  
    const checkNotificationStatus = async () => {
      try {
        console.log("Checking notification status...");
        const response = await fetchWithAuth(
          `/Notification/notification/${notificationId}`
        );
        if (!response.ok) throw new Error("Failed to fetch status");
  
        const data = await response.json();
  
  
        if (data.isAccepted) {
          setPortfolioStatus("added");
          localStorage.removeItem(`notification - ${startupId} - ${profile.id}`);
        } else if (!data.isAccepted && !data.pending) {
          setPortfolioStatus("rejected");
        } else if (!data.isAccepted && data.pending) {
          setPortfolioStatus("requesting");
        }
      } catch (error) {
        console.error("Error checking notification status:", error);
      }
    };
  
    checkNotificationStatus();
  
  }, [notificationId]); 
  

  return (
    <div className="mb-10 flex flex-wrap items-center justify-between border-b border-body-color border-opacity-10 pb-4 dark:border-white dark:border-opacity-10">
      <div className="flex flex-wrap items-center">
        <div className="mb-5 mr-10 flex items-center">
          <div className="mr-4">
            <div className="relative h-10 w-10 overflow-hidden rounded-full">
              <img
                src={image}
                alt="author"
                className="object-cover w-full h-full"
              />
            </div>
          </div>
          <div className="w-full">
            <span className="mb-1 text-base font-medium text-body-color">
              <span>
                <Link to={`/singleuser/${entrepreneur?.id}`}>
                  {entrepreneur?.fullName}
                </Link>
              </span>
            </span>
          </div>
        </div>
        <div className="mb-5 flex items-center">
          <p className="mr-5 flex items-center text-base font-medium text-body-color">
            <span className="mr-3">
              <svg
                width="15"
                height="15"
                viewBox="0 0 15 15"
                className="fill-current"
              >
                <path d="M3.89531 8.67529H3.10666C2.96327 8.67529 2.86768 8.77089 2.86768 8.91428V9.67904C2.86768 9.82243 2.96327 9.91802 3.10666 9.91802H3.89531C4.03871 9.91802 4.1343 9.82243 4.1343 9.67904V8.91428C4.1343 8.77089 4.03871 8.67529 3.89531 8.67529Z" />
                <path d="M6.429 8.67529H5.64035C5.49696 8.67529 5.40137 8.77089 5.40137 8.91428V9.67904C5.40137 9.82243 5.49696 9.91802 5.64035 9.91802H6.429C6.57239 9.91802 6.66799 9.82243 6.66799 9.67904V8.91428C6.66799 8.77089 6.5485 8.67529 6.429 8.67529Z" />
                <path d="M8.93828 8.67529H8.14963C8.00624 8.67529 7.91064 8.77089 7.91064 8.91428V9.67904C7.91064 9.82243 8.00624 9.91802 8.14963 9.91802H8.93828C9.08167 9.91802 9.17727 9.82243 9.17727 9.67904V8.91428C9.17727 8.77089 9.08167 8.67529 8.93828 8.67529Z" />
                <path d="M11.4715 8.67529H10.6828C10.5394 8.67529 10.4438 8.77089 10.4438 8.91428V9.67904C10.4438 9.82243 10.5394 9.91802 10.6828 9.91802H11.4715C11.6149 9.91802 11.7105 9.82243 11.7105 9.67904V8.91428C11.7105 8.77089 11.591 8.67529 11.4715 8.67529Z" />
                <path d="M3.89531 11.1606H3.10666C2.96327 11.1606 2.86768 11.2562 2.86768 11.3996V12.1644C2.86768 12.3078 2.96327 12.4034 3.10666 12.4034H3.89531C4.03871 12.4034 4.1343 12.3078 4.1343 12.1644V11.3996C4.1343 11.2562 4.03871 11.1606 3.89531 11.1606Z" />
                <path d="M6.429 11.1606H5.64035C5.49696 11.1606 5.40137 11.2562 5.40137 11.3996V12.1644C5.40137 12.3078 5.49696 12.4034 5.64035 12.4034H6.429C6.57239 12.4034 6.66799 12.3078 6.66799 12.1644V11.3996C6.66799 11.2562 6.5485 11.1606 6.429 11.1606Z" />
                <path d="M8.93828 11.1606H8.14963C8.00624 11.1606 7.91064 11.2562 7.91064 11.3996V12.1644C7.91064 12.3078 8.00624 12.4034 8.14963 12.4034H8.93828C9.08167 12.4034 9.17727 12.3078 9.17727 12.1644V11.3996C9.17727 11.2562 9.08167 11.1606 8.93828 11.1606Z" />
                <path d="M11.4715 11.1606H10.6828C10.5394 11.1606 10.4438 11.2562 10.4438 11.3996V12.1644C10.4438 12.3078 10.5394 12.4034 10.6828 12.4034H11.4715C11.6149 12.4034 11.7105 12.3078 11.7105 12.1644V11.3996C11.7105 11.2562 11.591 11.1606 11.4715 11.1606Z" />
                <path d="M13.2637 3.3697H7.64754V2.58105C8.19721 2.43765 8.62738 1.91189 8.62738 1.31442C8.62738 0.597464 8.02992 0 7.28906 0C6.54821 0 5.95074 0.597464 5.95074 1.31442C5.95074 1.91189 6.35702 2.41376 6.93058 2.58105V3.3697H1.31442C0.597464 3.3697 0 3.96716 0 4.68412V13.2637C0 13.9807 0.597464 14.5781 1.31442 14.5781H13.2637C13.9807 14.5781 14.5781 13.9807 14.5781 13.2637V4.68412C14.5781 3.96716 13.9807 3.3697 13.2637 3.3697ZM6.6677 1.31442C6.6677 0.979841 6.93058 0.716957 7.28906 0.716957C7.62364 0.716957 7.91042 0.979841 7.91042 1.31442C7.91042 1.649 7.64754 1.91189 7.28906 1.91189C6.95448 1.91189 6.6677 1.6251 6.6677 1.31442ZM1.31442 4.08665H13.2637C13.5983 4.08665 13.8612 4.34954 13.8612 4.68412V6.45261H0.716957V4.68412C0.716957 4.34954 0.979841 4.08665 1.31442 4.08665ZM13.2637 13.8612H1.31442C0.979841 13.8612 0.716957 13.5983 0.716957 13.2637V7.16957H13.8612V13.2637C13.8612 13.5983 13.5983 13.8612 13.2637 13.8612Z" />
              </svg>
            </span>
            {startDate}
          </p>

          <p className="flex items-center text-base font-medium text-body-color">
            {formData?.startupAddress}
          </p>
        </div>
      </div>
      {(role === "Investor" || role === "investor") && (
        <div>
          <button
            onClick={handleClick}
            className={`inline-flex items-center justify-center rounded-full px-4 py-2 text-sm font-semibold transition-all duration-300 ${
              addedToRadar ? "bg-green-600 text-white" : "bg-primary text-white"
            }`}
          >
            {addedToRadar ? (
              <>
                <CheckCircle className="w-4 h-4 mr-2" /> Added to Radar
              </>
            ) : (
              "Add to Radar"
            )}
          </button>
          <button
            onClick={handleAddToPortfolio}
            disabled={(portfolioStatus === "requesting" || portfolioStatus === "Other Investor")}
            className={`inline-flex items-center justify-center rounded-full px-4 py-2 ml-2 text-sm font-semibold transition-all duration-300 ${
              portfolioStatus === "added"
                ? "bg-green-600 text-white"
                : portfolioStatus === "requesting"
                ? "bg-yellow text-white"
                : portfolioStatus === "rejected"
                ? "bg-red-600 text-white"
                : "bg-primary text-white"
            }`}
          >
            {portfolioStatus === "added" ? (
              <>
                <CheckCircle className="w-4 h-4 mr-2 mb-1" /> Added to Portfolio
              </>
            ) : portfolioStatus === "requesting" ? (
              <>
                <CheckCircle className="w-4 h-4 mr-2 mb-1" /> Requesting
              </>
            ) : portfolioStatus === "rejected" ? (
              <>
                <XCircle className="w-4 h-4 mr-2 mb-1" /> (Rejected) Retry Request
              </>
            ) :
             portfolioStatus === "Other Investor" ? (
              <>
                <XCircle className="w-4 h-4 mr-2 mb-1" /> Other Investor 
              </>
            ) : (
              <>Add to Portfolio</>
            )}
          </button>
        </div>
      )}
    </div>
  );
};

export default Svg1;
