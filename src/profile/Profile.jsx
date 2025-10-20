import closeIcon from "@assets/close.png";//
import errorIcon from "@assets/error.png";//
import successIcon from "@assets/checkmark.png";//
import { useEffect, useState } from "react";//
import { useFetchWithAuth } from "../utils/fetchWithAuth";//
import { useLoading } from "../../LoadingContext";//
import PasswordModal from "../modals/PasswordModal";//

import DefaultProfilePicture from "@assets/default-profile-picture.png";//
import jsonData from "../baseUrl.json";//
// import { useAuthStore } from "../store/authStore";//
import { toast } from "react-toastify";//
import useSavePhoto from "./hooks/useSavePhoto";//
import ProfilePhoto from "./ProfilePhoto";//
import Svg1 from "./Svg1";//
import Svg2 from "./Svg2";//
import Svg3 from "./Svg3";//

const baseUrl = jsonData.url;

const Profile = () => {
  const { setLoading } = useLoading();
  const { fetchWithAuth } = useFetchWithAuth();
  const [modalOpen, setModalOpen] = useState(false);
  const [image, setImage] = useState(DefaultProfilePicture);
  const { savePhoto, isLoading, error } = useSavePhoto(fetchWithAuth);


  const [formData, setFormData] = useState({
    id: "",
    fullName: "",
    userName: "",
    email: "",
    phoneNumber: null,
    role: null,
    companyId: null,
    companyName: null,
    companyWebsite: null,
    companyAddress: null,
  });


  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true);
        const response = await fetchWithAuth(`/Profile/get-profile`, {
          method: "GET",
        });
        setLoading(false);
        const result = await response.json();
        setFormData(result);
        if (result.profileUrl !== null)
          setImage(
            `${baseUrl.slice(0, -4)}/uploads/${
              result.profileUrl
            }?t=${new Date().getTime()}`
          );
      } catch (error) {
        console.error("Failed to fetch profile info:", error);
      }
    };

    fetchProfile();
    console.log("FormData", formData);
  }, []);

  const handleClose = () => {
    setModalOpen(false);
  };

  const handleChange = (e) => {
    const onlyNumbers = e.target.value.replace(/\D/g, "");
    setFormData((prev) => ({ ...prev, phoneNumber: onlyNumbers }));
  };

  const handleSave = async () => {
    if (image) {
      await savePhoto(image);
    }

    try {
      if (formData.role === "Investor" || formData.role === "investor") {
        if (
          formData.companyName !== null ||
          formData.companyAddress !== null ||
          formData.companyWebsite !== null
        ) {
          const companyData = {
            id: formData.companyId,
            companyName: formData.companyName,
            companyAddress: formData.companyAddress,
            companyWebsite: formData.companyWebsite,
            investorId: formData.id,
          };
          await fetchWithAuth("/Company/update-company", {
            method: "PUT",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify(companyData),
          });
        }
      }

      const response = await fetchWithAuth(`/User/update`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        toast("User updated successfully", {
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
      }
    } catch (error) {
      toast.error(error.message, {
        position: "top-center",
        autoClose: 4000,
        closeOnClick: true,
        draggable: true,
        icon: (
          <img
            src={errorIcon}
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
    }
  };

  return (
    <>
      <section className="overflow-hidden pb-[120px] pt-[180px]">
        <div className="container">
          <div className="-mx-4 flex flex-wrap">
            <div className="w-full px-4 lg:w-8/12">
              <div>
                <div className="mb-10 flex flex-wrap items-center justify-between border-b border-body-color border-opacity-10 pb-4 dark:border-white dark:border-opacity-10">
                  <div className="flex flex-wrap items-center">
                    <div className="mb-5 mr-10 flex items-center">
                      <div className="mr-4">
                        <div className="relative h-10 w-10 overflow-hidden rounded-full">
                          <img
                            src={image || DefaultProfilePicture}
                            alt="author"
                            className="object-cover w-full h-full"
                          />
                        </div>
                      </div>
                      <div className="w-full">
                        <span className="mb-1 text-base font-medium text-body-color">
                          {formData.fullName}
                        </span>
                      </div>
                    </div>
                    <Svg1 email={formData.email} phone={formData.phoneNumber} />
                  </div>
                  <div className="mb-5">
                    {formData.role === "Entrepreneur" ? (
                      <>
                        <a
                          href="/create-startup"
                          className="inline-flex items-center justify-center rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white"
                        >
                          Create New Startup
                        </a>
                        {/* <a
                          href="/chat"
                          className="inline-flex items-center justify-center rounded-full bg-primary px-4 py-2 ml-2 text-sm font-semibold text-white"
                        >
                          Chat
                        </a> */}
                      </>
                    ) : (
                      <>
                        {/* <a
                          href="/chat"
                          className="inline-flex items-center justify-center rounded-full bg-primary px-4 py-2 ml-2 text-sm font-semibold text-white"
                        >
                          Chat
                        </a> */}
                      </>
                    )}
                  </div>
                </div>
                <section className="relative z-10 overflow-hidden  ">
                  <div className="container">
                    <div className="-mx-4 flex flex-wrap">
                      <div className="w-full px-4">
                        <div className="shadow-three mx-auto max-w-[300px] md:max-w-[1000px] rounded bg-white px-6 py-10 dark:bg-dark sm:p-[60px]">
                          <h3 className="mb-3 text-center text-2xl font-bold text-black dark:text-white sm:text-3xl">
                            Your account
                          </h3>
                          <div className="mb-4 flex items-center justify-center ">
                            <span className="hidden h-[1px] w-[full] max-w-[60px] bg-body-color/50 sm:block"></span>
                          </div>

                          <ProfilePhoto
                            image={image}
                            setImage={setImage}
                            defaultImage={DefaultProfilePicture}
                            formData={formData}
                          />
                          <div className="md:grid md:grid-cols-2 gap-8 w-full">
                            <div className="">
                              <label
                                htmlFor="name"
                                className="mb-3 block text-sm text-dark dark:text-white"
                              >
                                Full Name
                              </label>
                              <input
                                value={formData.fullName}
                                type="text"
                                name="name"
                                placeholder="Enter your full name"
                                className="border-stroke dark:text-body-color-dark dark:shadow-two w-full rounded-sm border bg-[#f8f8f8] px-6 py-3 text-base text-body-color outline-none transition-all duration-300 focus:border-primary dark:border-transparent dark:bg-[#2C303B] dark:focus:border-primary dark:focus:shadow-none"
                                onChange={(e) =>
                                  setFormData({
                                    ...formData,
                                    fullName: e.target.value,
                                  })
                                }
                              />
                            </div>
                            <div className="">
                              <label
                                htmlFor="name"
                                className="mb-3 block text-sm text-dark dark:text-white"
                              >
                                Username
                              </label>
                              <input
                                value={formData.userName}
                                type="text"
                                name="name"
                                placeholder="Enter your full name"
                                className="border-stroke dark:text-body-color-dark dark:shadow-two w-full rounded-sm border bg-[#f8f8f8] px-6 py-3 text-base text-body-color outline-none transition-all duration-300 focus:border-primary dark:border-transparent dark:bg-[#2C303B] dark:focus:border-primary dark:focus:shadow-none"
                                onChange={(e) =>
                                  setFormData({
                                    ...formData,
                                    userName: e.target.value,
                                  })
                                }
                              />
                            </div>

                            <div className="mb-8">
                              <label
                                htmlFor="name"
                                className="mb-3 block text-sm text-dark dark:text-white"
                              >
                                Email
                              </label>
                              <input
                                value={formData.email}
                                type="text"
                                name="name"
                                placeholder="Enter your full name"
                                className="border-stroke dark:text-body-color-dark dark:shadow-two w-full rounded-sm border bg-[#f8f8f8] px-6 py-3 text-base text-body-color outline-none transition-all duration-300 focus:border-primary dark:border-transparent dark:bg-[#2C303B] dark:focus:border-primary dark:focus:shadow-none"
                                onChange={(e) =>
                                  setFormData({
                                    ...formData,
                                    email: e.target.value,
                                  })
                                }
                              />
                            </div>

                            <div className="mb-8">
                              <label
                                htmlFor="name"
                                className="mb-3 block text-sm text-dark dark:text-white"
                              >
                                Phone Number
                              </label>
                              <input
                                value={formData.phoneNumber}
                                type="text"
                                name="name"
                                placeholder="Enter your full name"
                                className="border-stroke dark:text-body-color-dark dark:shadow-two w-full rounded-sm border bg-[#f8f8f8] px-6 py-3 text-base text-body-color outline-none transition-all duration-300 focus:border-primary dark:border-transparent dark:bg-[#2C303B] dark:focus:border-primary dark:focus:shadow-none"
                                onChange={handleChange}
                              />
                            </div>

                            {formData.role === "Investor" && (
                              <>
                                <div className="mb-8">
                                  <label
                                    htmlFor="name"
                                    className="mb-3 block text-sm text-dark dark:text-white"
                                  >
                                    Company name
                                  </label>
                                  <input
                                    value={formData.companyName}
                                    type="text"
                                    name="name"
                                    placeholder="Enter your full name"
                                    className="border-stroke dark:text-body-color-dark dark:shadow-two w-full rounded-sm border bg-[#f8f8f8] px-6 py-3 text-base text-body-color outline-none transition-all duration-300 focus:border-primary dark:border-transparent dark:bg-[#2C303B] dark:focus:border-primary dark:focus:shadow-none"
                                    onChange={(e) =>
                                      setFormData({
                                        ...formData,
                                        companyName: e.target.value,
                                      })
                                    }
                                  />
                                </div>
                                <div className="mb-8">
                                  <label
                                    htmlFor="name"
                                    className="mb-3 block text-sm text-dark dark:text-white"
                                  >
                                    Company address
                                  </label>
                                  <input
                                    value={formData.companyAddress}
                                    type="text"
                                    name="name"
                                    placeholder="Enter your full name"
                                    className="border-stroke dark:text-body-color-dark dark:shadow-two w-full rounded-sm border bg-[#f8f8f8] px-6 py-3 text-base text-body-color outline-none transition-all duration-300 focus:border-primary dark:border-transparent dark:bg-[#2C303B] dark:focus:border-primary dark:focus:shadow-none"
                                    onChange={(e) =>
                                      setFormData({
                                        ...formData,
                                        companyAddress: e.target.value,
                                      })
                                    }
                                  />
                                </div>
                                <div className="mb-8">
                                  <label
                                    htmlFor="name"
                                    className="mb-3 block text-sm text-dark dark:text-white"
                                  >
                                    Company website
                                  </label>
                                  <input
                                    value={formData.companyWebsite}
                                    type="text"
                                    name="name"
                                    placeholder="Enter your full name"
                                    className="border-stroke dark:text-body-color-dark dark:shadow-two w-full rounded-sm border bg-[#f8f8f8] px-6 py-3 text-base text-body-color outline-none transition-all duration-300 focus:border-primary dark:border-transparent dark:bg-[#2C303B] dark:focus:border-primary dark:focus:shadow-none"
                                    onChange={(e) =>
                                      setFormData({
                                        ...formData,
                                        companyWebsite: e.target.value,
                                      })
                                    }
                                  />
                                </div>
                              </>
                            )}
                          </div>

                          <p className="text-center text-base font-medium text-body-color">
                            <button
                              className="text-primary hover:underline mb-10"
                              onClick={() => setModalOpen(!modalOpen)}
                            >
                              Change password
                            </button>
                          </p>

                          <button
                            className="rounded-sm w-full bg-primary px-8 py-4 text-base font-semibold text-white duration-300 ease-in-out hover:bg-primary/80"
                            onClick={handleSave}
                          >
                            Save
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                  <Svg2 />
                </section>
              </div>
            </div>
            <Svg3 id={formData?.id} role={formData?.role}/>
          </div>
        </div>
      </section>
      <PasswordModal isOpen={modalOpen} onClose={handleClose} />
    </>
  );
};

export default Profile;
