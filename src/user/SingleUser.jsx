
import { useEffect, useState } from "react";//
import { useFetchWithAuth } from "../utils/fetchWithAuth";//
import { useLoading } from "../../LoadingContext";//
// import PasswordModal from "../modals/PasswordModal";//

import DefaultProfilePicture from "@assets/default-profile-picture.png";//
import jsonData from "../baseUrl.json";//

import { useParams } from "react-router-dom";//
import { jwtDecode } from "jwt-decode";//
import ProfilePhoto from "./ProfilePhoto";//
import Svg2 from "./Svg2";//
import Svg3 from "./Svg3";//
import Svg1 from "./Svg1";//

const baseUrl = jsonData.url;

const SingleUser = () => {
  const { id } = useParams();
  const { setLoading } = useLoading();
  const { fetchWithAuth } = useFetchWithAuth();
  const [image, setImage] = useState(DefaultProfilePicture);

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
    const fetchSingleUser = async () => {
      try {
        setLoading(true);
        const response = await fetchWithAuth(`/User/get-by-id?id=${id}`, {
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

    fetchSingleUser();
  }, []);

  const getUserRole = () => {
    const token = localStorage.getItem("accessToken"); 
  
    if (!token) return null; 
  
    try {
      const decodedToken = jwtDecode(token); 
      return decodedToken.role; 
    } catch (error) {
      console.error( error);
      return null;
    }
  };
  
  const userRole = getUserRole();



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
                    <>
                      {/* <a
                        href="/chat"
                        className="inline-flex items-center justify-center rounded-full bg-primary px-4 py-2 ml-2 text-sm font-semibold text-white"
                      >
                        Chat
                      </a> */}
                    </>
                  </div>
                </div>
                <section className="relative z-10 overflow-hidden  ">
                  <div className="container">
                    <div className="-mx-4 flex flex-wrap">
                      <div className="w-full px-4">
                        <div className="shadow-three mx-auto max-w-[300px] md:max-w-[1000px] rounded bg-white px-6 py-10 dark:bg-dark sm:p-[60px]">
                          <div className="mb-4 flex items-center justify-center ">
                            <span className="hidden h-[1px] w-[full] max-w-[60px] bg-body-color/50 sm:block"></span>
                          </div>

                          <div className="md:grid md:grid-cols-2 gap-8 w-full">
                            <ProfilePhoto
                              image={image}
                              setImage={setImage}
                              defaultImage={DefaultProfilePicture}
                              formData={formData}
                            />
                            <div>
                              <label
                                htmlFor="name"
                                className="mb-7 font-bold text-2xl block  text-dark dark:text-white justify-center items-center text-wrap "
                              >
                                {formData.fullName}
                              </label>
                              <label>About</label>
                            </div>
                          </div>
                          <div className="md:grid md:grid-cols-2 gap-8 w-full">
                            <div className=" mt-10">
                              <label
                                htmlFor="name"
                                className="mb-7 block text-sm text-dark dark:text-white"
                              >
                                {formData.email}
                              </label>
                              <label
                                htmlFor="name"
                                className="mb-7 block text-sm text-dark dark:text-white"
                              >
                                {formData.phoneNumber}
                              </label>
                            </div>

                            {formData.role === "Investor" && (
                              <>
                                <div className="mb-8 mt-10">
                                  <label
                                    htmlFor="name"
                                    className="mb-7 block text-sm text-dark dark:text-white"
                                  >
                                    {formData?.companyName}
                                  </label>
                                  <label
                                    htmlFor="name"
                                    className="mb-7 block text-sm text-dark dark:text-white"
                                  >
                                    {formData?.companyAddress}
                                  </label>
                                  <label
                                    htmlFor="name"
                                    className="mb-7 block text-sm text-dark dark:text-white"
                                  >
                                    {formData?.companyWebsite}
                                  </label>
                                </div>
                                <div className="mb-8"></div>
                              </>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <Svg2 />
                </section>
              </div>
            </div>
            <Svg3 id={formData?.id} role={formData?.role} userRole={userRole} />
          </div>
        </div>
      </section>
    </>
  );
};

export default SingleUser;
