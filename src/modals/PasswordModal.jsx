import { AnimatePresence } from "framer-motion";//
import { useEffect, useState } from "react";
import Svg1 from "./Svg1";//
import closePng from "@assets/close.png";//
import { useLoading } from "../../LoadingContext";//
import { useFetchWithAuth } from "../utils/fetchWithAuth";//
import { toast } from "react-toastify";//
import warnIcon from "@assets/warnIcon.png";//
import closeIcon from "@assets/close.png";//
import successIcon from "@assets/checkmark.png";//
import { motion } from "framer-motion";

const PasswordModal = ({ isOpen, onClose }) => {
  const { theme } = "dark";
  const { setLoading } = useLoading();
  const { fetchWithAuth } = useFetchWithAuth();
  const [formData, setFormData] = useState({
    currentPassword: "",
    newPassword: "",
    passwordConfirm: "",
  });



  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isOpen]);

  const handleChangePassword = async () => {
    if (formData.newPassword !== formData.passwordConfirm) {
      toast("Passwords do not match!", {
        position: "top-center",
        autoClose: 4000,
        closeOnClick: true,
        draggable: true,
        icon: (
          <img src={warnIcon} alt="Warning" style={{ width: 20, height: 20 }} />
        ),
        closeButton: (
          <img
            src={closeIcon}
            alt="Close"
            className="absolute top-2 right-2 cursor-pointer"
            style={{ width: 20, height: 20 }}
          />
        ),
        style: {
          backgroundColor: "#101820",
          color: "#FFF",
          fontWeight: "bold",
          padding: "10px",
        },
      });
      return;
    }
    setLoading(true);
    try {
      const response = await fetchWithAuth(`/Profile/change-password`, {
        method: "PUT",
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (data === false) {
        toast("Current password is incorrect!", {
          position: "top-center",
          autoClose: 4000,
          closeOnClick: true,
          draggable: true,
          icon: (
            <img
              src={warnIcon}
              alt="Warning"
              style={{ width: 20, height: 20 }}
            />
          ),
          closeButton: (
            <img
              src={closeIcon}
              alt="Close"
              className="absolute top-2 right-2 cursor-pointer"
              style={{ width: 20, height: 20 }}
            />
          ),
          style: {
            backgroundColor: "#101820",
            color: "#FFF",
            fontWeight: "bold",
            padding: "10px",
          },
        });
        return;
      }
      else if(data === true){
        toast("Password changed cuccessfully!", {
            position: "top-center",
            autoClose: 4000,
            closeOnClick: true,
            draggable: true,
            icon: (
              <img
                src={successIcon}
                alt="Warning"
                style={{ width: 20, height: 20 }}
              />
            ),
            closeButton: (
              <img
                src={closeIcon}
                alt="Close"
                className="absolute top-2 right-2 cursor-pointer"
                style={{ width: 20, height: 20 }}
              />
            ),
            style: {
              backgroundColor: "#101820",
              color: "#FFF",
              fontWeight: "bold",
              padding: "10px",
            },
          });
         onClose();
        }
        
      
    } catch (error) {
      console.error("Failed to fetch ", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.section
          id="contact"
          className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-70"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="relative z-10 rounded-sm bg-white p-8 shadow-three dark:bg-gray-dark sm:p-11 lg:p-8 xl:p-11 max-w-[400px]">
            <button
              onClick={onClose}
              className="absolute top-1 right-0 w-10 h-10"
            >
              <img src={closePng} className="w-8 h-8" alt="Close" />
            </button>

            <h3 className="mb-10 text-2xl font-bold leading-tight text-black dark:text-white">
              Change your password
            </h3>

            <div>
              <input
                type="password"
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    currentPassword: e.target.value,
                  })
                }
                name="currentPassword"
                placeholder="Enter your current password"
                className="border-stroke mb-4 w-full rounded-sm border bg-[#f8f8f8] px-6 py-3 text-base text-body-color outline-none focus:border-primary dark:border-transparent dark:bg-[#2C303B] dark:text-body-color-dark dark:shadow-two dark:focus:border-primary dark:focus:shadow-none"
              />
              <input
                type="password"
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    newPassword: e.target.value,
                  })
                }
                name="newPassword"
                placeholder="Enter your new password"
                className="border-stroke mb-4 w-full rounded-sm border bg-[#f8f8f8] px-6 py-3 text-base text-body-color outline-none focus:border-primary dark:border-transparent dark:bg-[#2C303B] dark:text-body-color-dark dark:shadow-two dark:focus:border-primary dark:focus:shadow-none"
              />
              <input
                type="password"
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    passwordConfirm: e.target.value,
                  })
                }
                name="passwordConfirm"
                placeholder="Enter your new password confirm"
                className="border-stroke mb-4 w-full rounded-sm border bg-[#f8f8f8] px-6 py-3 text-base text-body-color outline-none focus:border-primary dark:border-transparent dark:bg-[#2C303B] dark:text-body-color-dark dark:shadow-two dark:focus:border-primary dark:focus:shadow-none"
              />
              <input
                type="submit"
                value="Save"
                onClick={handleChangePassword}
                className="mb-5 flex w-full cursor-pointer items-center justify-center rounded-sm bg-primary px-9 py-4 text-base font-medium text-white shadow-submit duration-300 hover:bg-primary/90 dark:shadow-submit-dark"
              />
            </div>

            <Svg1 theme={theme} />
          </div>
        </motion.section>
      )}
    </AnimatePresence>
  );
};

export default PasswordModal;
