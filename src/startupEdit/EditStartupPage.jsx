import closeIcon from "@assets/close.png"; //
import errorIcon from "@assets/error.png"; //
import successIcon from "@assets/checkmark.png"; //
import { useEffect, useState } from "react"; //
import { useFetchWithAuth } from "../utils/fetchWithAuth"; //
import DefaultStartupPicture from "@assets/no-image.jpg"; //
import StartupPhoto from "../startup/StartupPhoto"; //
import { toast } from "react-toastify"; //
import { useLoading } from "../../LoadingContext"; //
import FileUploadModal from "../modals/FileUploadModal"; //
import { useNavigate, useParams } from "react-router-dom"; //
import StartupForm1 from "../startup/StartupForm1"; //
import StartupForm2 from "../startup/StartupForm2"; //
import updatePhoto from "./hooks/updatePhoto"
import jsonData from "../baseUrl.json";

const baseUrl = jsonData.url;

const EditStartupPage = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { setLoading } = useLoading();
  const [startupId, setStartupId] = useState(id);
  const { fetchWithAuth } = useFetchWithAuth();
  const [photo, setPhoto] = useState(null);
  const [files, setFiles] = useState([]);
  const [prevFiles, setPrevFiles] = useState([]);
  const [isSocialMedias, setIsSocialMedias] = useState(false);
  const [categoryPhase, setCategoryPhase] = useState([]);
  const [categoryEmployeeCount, setCategoryEmployeeCount] = useState([]);
  const [categorySector, setCategorySector] = useState([]);
  const { saveUpdatePhoto } = updatePhoto({ fetchWithAuth, startupId });

  const [socialMedias, setSocialMedias] = useState([]);
  const [formData, setFormData] = useState({
    id: null,
    startupName: "",
    startupSlogan: "",
    startupDescription: "",
    coverPhotoPath: null,
    startupAddress: null,
    startupStartDate: null,
    socialMediaId: null,
    startupWebAddress: null,
    categoryStartupPhaseId: null,
    categoryStartupEmployeeCountId: null,
    categoryStartupSectorId: null,
    tikTok: null,
    x: null,
    instagram: null,
    youtube: null,
    facebook: null,
    linkedin: null,
    isActive: false,
    entrepreneurId: null,
  });

  const [isActiveStartup, setIsActiveStartup] = useState(false);
  console.log("ISdfa",isActiveStartup);

  const handleYesClick = () => {
    setIsActiveStartup(true);
  };

  const handleNoClick = () => {
    setIsActiveStartup(false);
  };

  useEffect(() => {
    setFormData((prevData) => ({
      ...prevData,
      isActive: isActiveStartup,
    }));

  }, [isActiveStartup]);


  const [modalOpen, setModalOpen] = useState(false);

  const handleClose = () => {
    setModalOpen(false);
  };

  useEffect(() => {
    const fetchStartup = async () => {
      const response = await fetchWithAuth(`/Startup/${id}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });

      const data = await response.json();

      setFormData(data);
      setStartupId(id);
      setPrevFiles(data.filePaths);
    setIsActiveStartup(data.isActive)

      const socialMediaResponse = await fetchWithAuth(
        `/SocialMedia/get-social-medias-by-id?id=${data.socialMediaId}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      const socialMediaData = await socialMediaResponse.json();

      setSocialMedias(socialMediaData);
      if (socialMediaData !== null) {
        setIsSocialMedias(true);
      }
    };

    fetchStartup();
  }, []);

  const uploadCoverPhoto = async (imageFile, startupId) => {
    try {
      const formData = new FormData();
      formData.append("photo", imageFile); // File/Blob object olmalıdır

      const response = await fetchWithAuth(
        `/Startup/upload-startup-photo?startupId=${startupId}`,
        {
          method: "POST",
          body: formData, // Content-Type yazma
        }
      );

      if (!response.ok) throw new Error("Upload failed");
      console.log("Upload successful");
    } catch (err) {
      console.error(err);
    }
  };

  const handleEdit = async () => {
    const missingFields = [];

    if (!formData.startupName) missingFields.push("Startup Name");
    if (!formData.startupAddress) missingFields.push("Startup Address");
    if (!formData.categoryStartupPhaseId) missingFields.push("Startup Phase");
    if (!formData.categoryStartupEmployeeCountId)
      missingFields.push("Employee Count");
    if (!formData.categoryStartupSectorId) missingFields.push("Startup Sector");
    if (!formData.startupStartDate) missingFields.push("Startup Start Date");

    // if (photo) {
    //   setFormData((prev) => ({
    //     ...prev,
    //     coverPhotoPath: `${baseUrl.slice(0, -4)}/uploads/${photo}`,
    //   }));
    // }
    // console.log("Fomrda", formData);
    if (missingFields.length > 0) {
      toast.error(`${missingFields.join(", ")} is required!`, {
        position: "top-center",
        autoClose: 4000,
        closeOnClick: true,
        draggable: true,
        icon: (
          <img src={errorIcon} alt="Error" style={{ width: 20, height: 20 }} />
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
 
      // navigate("/profile")
    
    try {
      const response = await fetchWithAuth(`/Startup`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        toast("Startup updated successfully", {
          position: "top-center",
          autoClose: 4000,
          closeOnClick: true,
          draggable: true,
          icon: (
            <img
              src={successIcon}
              alt="Success"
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
       if (photo) {
      await saveUpdatePhoto(photo);
    }
      navigate("/profile")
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

  useEffect(() => {
    const formDataFiles = new FormData();

    const fetchFiles = async () => {
      files.forEach((file) => {
        formDataFiles.append("Files", file);
      });
      await fetchWithAuth(`/Startup/upload-files?startupId=${startupId}`, {
        method: "POST",
        body: formDataFiles,
      });

      if (photo) {
        await saveUpdatePhoto(photo);
      }
    };

    fetchFiles();
  }, [startupId]);

  useEffect(() => {
    setPhoto(
      `${baseUrl.slice(0, -4)}/uploads/${formData?.coverPhotoPath}` ??
        DefaultStartupPicture
    );
  }, [formData.coverPhotoPath]);

  useEffect(() => {
    const fetchCategoryPhase = async () => {
      const response = await fetchWithAuth(
        "/CategoryStartupPhase/get-all-category-startup-phase",
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      if (response.ok) {
        const data = await response.json();
        setCategoryPhase(data);
      }
    };

    const fetchCategoryEmployeeCount = async () => {
      const response = await fetchWithAuth(
        "/CategoryStartupEmployeeCount/get-all-category-startup-employee-count",
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      if (response.ok) {
        const data = await response.json();
        setCategoryEmployeeCount(data);
      }
    };

    const fetchCategorySector = async () => {
      const response = await fetchWithAuth(
        "/CategoryStartupSector/get-all-category-startup-sector",
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      if (response.ok) {
        const data = await response.json();
        setCategorySector(data);
      }
    };
    fetchCategoryPhase();
    fetchCategoryEmployeeCount();
    fetchCategorySector();
  }, []);

  return (
    <>
      <section className="overflow-hidden pb-[120px] pt-[180px] w-full  ">
        <div className="container">
          <div className="">
            <div className="w-full ">
              <div>
                <div className="mb-10 flex flex-wrap items-center justify-between border-b border-body-color border-opacity-10 pb-4 dark:border-white dark:border-opacity-10">
                  <div className="flex flex-wrap items-center">
                    <div className="mb-5 mr-10 flex items-center">
                      <div className="mr-4">
                        <div className="relative h-20 w-28 overflow-hidden ">
                          <img
                            src={photo || DefaultStartupPicture}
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
                    {/* <Svg1 email={formData.email} phone={formData.phoneNumber} /> */}
                  </div>
                </div>
                <section className="relative z-10 overflow-hidden  ">
                  <div className="container">
                    <div className="-mx-4 flex flex-wrap">
                      <div className="w-full px-4">
                        <div className="shadow-three mx-auto max-w-[300px] md:max-w-[2000px] rounded bg-white px-6 py-10 dark:bg-dark sm:p-[60px]">
                          <h3 className="mb-3 text-center text-2xl font-bold text-black dark:text-white sm:text-3xl">
                            Create New Startup
                          </h3>
                          <div className="mb-4 flex items-center justify-center ">
                            <span className="hidden h-[1px] w-[full] max-w-[60px] bg-body-color/50 sm:block"></span>
                          </div>

                          <StartupPhoto
                            image={photo}
                            setImage={setPhoto}
                            defaultImage={DefaultStartupPicture}
                          />
                          <StartupForm1
                            formData={formData}
                            setFormData={setFormData}
                            isSocialMedias={isSocialMedias}
                            setIsSocialMedias={setIsSocialMedias}
                            modalOpen={modalOpen}
                            setModalOpen={setModalOpen}
                            socialMedias={socialMedias}
                          />

                          <StartupForm2
                            categoryPhase={categoryPhase}
                            categoryEmployeeCount={categoryEmployeeCount}
                            categorySector={categorySector}
                            formData={formData}
                            setFormData={setFormData}
                            isActiveStartup={isActiveStartup}
                            setIsActiveStartup={setIsActiveStartup}
                            handleYesClick={handleYesClick}
                            handleNoClick={handleNoClick}
                          />
                          <button
                            className="rounded-sm w-full bg-primary px-8 py-4 text-base font-semibold text-white duration-300 ease-in-out hover:bg-primary/80"
                            onClick={handleEdit}
                          >
                            Save
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                  {/* <Svg2 /> */}
                </section>
              </div>
            </div>
            {/* <Svg3 /> */}
          </div>
        </div>
        <FileUploadModal
          isOpen={modalOpen}
          onClose={handleClose}
          files={files}
          setFiles={setFiles}
          prevFiles={prevFiles}
          setPrevFiles={setPrevFiles}
        />
      </section>
    </>
  );
};

export default EditStartupPage;
