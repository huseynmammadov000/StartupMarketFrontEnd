import React, { useEffect, useState } from "react";
import jsonData from "../baseUrl.json"; //
import DefaultProfilePicture from "@assets/default-profile-picture.png"; //
import { Link, useNavigate } from "react-router-dom"; //
import { CheckCircle, XCircle } from "lucide-react"; //
import { useFetchWithAuth } from "../utils/fetchWithAuth"; //
import { toast } from "react-toastify"; //
import { useLoading } from "../../LoadingContext"; //

const baseUrl = jsonData.url;

const Svg1 = ({ formData, entrepreneur, startupId, startupName, check }) => {
  const [startDate, setStartDate] = useState("");
  const [image, setImage] = useState(DefaultProfilePicture);
  const [addedToRadar, setAddedToRadar] = useState(false);
  const [portfolioStatus, setPortfolioStatus] = useState("idle");
  const navigate = useNavigate();
  const [isRetry, setIsRetry] = useState();
  const [role, setRole] = useState();
  const [profile, setProfile] = useState({});
  const [notificationId, setNotificationId] = useState();
  console.log("Statu", portfolioStatus);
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
        console.error("Invalid Date:", formData?.startupStartDate);
        setStartDate("Invalid Date");
      }
    } else {
      setStartDate("Date not found");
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

      console.log("Data", data);
      if (data === "added") setPortfolioStatus("added");
      else if (data === "otherInvestor") setPortfolioStatus("Other Investor");
      else setPortfolioStatus("idle");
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
    setIsRetry(true);
    var notificaitonMessage = `Investor ${profile.fullName} wants to add startup to portfolio.`;

    console.log("PORt", portfolioStatus);
    if (portfolioStatus === "added" || portfolioStatus === "Other Investor")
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
      localStorage.setItem(
        `notification - ${startupId} - ${profile?.id}`,
        JSON.stringify(data)
      );
    } catch (error) {
      console.error("Error sending notification:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (
      !startupId ||
      !profile?.id ||
      portfolioStatus == "added" ||
      portfolioStatus == "Other Investor"
    )
      return;

    const key = `notification - ${startupId} - ${profile?.id}`;

    const savedNotification = localStorage.getItem(key);

    if (savedNotification) {
      try {
        const parsedNotification = JSON.parse(savedNotification);
        console.log("Çözümlenmiş Bildirim:", parsedNotification);

        if (
          parsedNotification.relatedEntityId === startupId &&
          parsedNotification.senderId === profile?.id
        ) {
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
  console.log("NotifcationId", notificationId);

  useEffect(() => {
    if (!notificationId) return;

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
          localStorage.removeItem(
            `notification - ${startupId} - ${profile.id}`
          );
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
      {/* Sol taraf (profil, tarih, adres) */}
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
              <Link to={`/singleuser/${entrepreneur?.id}`}>
                {entrepreneur?.fullName}
              </Link>
            </span>
          </div>
        </div>

        <div className="mb-5 flex items-center">
          <p className="mr-5 flex items-center text-base font-medium text-body-color">
            <span className="mr-3">
              {/* Takvim ikonu */}
              <svg
                width="15"
                height="15"
                viewBox="0 0 15 15"
                className="fill-current"
              >
                <path d="M3.89531 8.67529H3.10666C2.96327 8.67529 2.86768 8.77089 2.86768 8.91428V9.67904C2.86768 9.82243 2.96327 9.91802 3.10666 9.91802H3.89531C4.03871 9.91802 4.1343 9.82243 4.1343 9.67904V8.91428C4.1343 8.77089 4.03871 8.67529 3.89531 8.67529Z" />
                {/* ...diğer path’ler */}
              </svg>
            </span>
            {startDate}
          </p>

          <p className="flex items-center text-base font-medium text-body-color">
            {formData?.startupAddress}
          </p>
        </div>
      </div>

      {/* Sağ taraf (buton) */}
      {check && (
        <div className="flex items-center space-x-2">
          <button
            onClick={() => navigate(`/edit-startup/${startupId}`)}
            className="bg-primary text-white px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 hover:bg-primary/80"
          >
            Edit
          </button>
        </div>
      )}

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
            disabled={
              portfolioStatus === "requesting" ||
              portfolioStatus === "Other Investor"
            }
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
                <XCircle className="w-4 h-4 mr-2 mb-1" /> (Rejected) Retry
                Request
              </>
            ) : portfolioStatus === "Other Investor" ? (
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
