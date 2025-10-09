import { useNavigate } from "react-router-dom";//
import DefaultStartupPicture from "@assets/no-image.jpg";//
import jsonData from "../baseUrl.json";//
import { useEffect, useState } from "react";//
import DefaultProfilePicture from "@assets/default-profile-picture.png";//
import { Trash2 } from "lucide-react";//
import { useFetchWithAuth } from "../utils/fetchWithAuth";//
import { useLoading } from "../../LoadingContext";//
import ConfirmModal from "../modals/ConfirmModal";//

const baseUrl = jsonData.url;

const SingleStartup = ({
  startup,
  isPortfolio = false,
  isRadar = false,
  handleRemoveRadar,
}) => {
  const {
    id,
    startupName,
    coverPhotoPath,
    startupDescription,
    entrepreneur,
    startupStartDate,
  } = startup;
  const [showModal, setShowModal] = useState(false);
  const [imageAuthor, setImageAuthor] = useState(DefaultStartupPicture);
  const [image, setImage] = useState(DefaultStartupPicture);
  const [startDate, setStartDate] = useState();
  const [startupId, setStartupId] = useState();
  const { setLoading } = useLoading();

  const navigate = useNavigate();
  const { fetchWithAuth } = useFetchWithAuth();

  useEffect(() => {
    if (startup && startup.coverPhotoPath) {
      setImage(`${baseUrl.slice(0, -4)}/uploads/${startup.coverPhotoPath}`);
    } else {
      setImage(DefaultStartupPicture);
    }
  }, [startup]);

  useEffect(() => {
    if (startup && entrepreneur.profileUrl) {
      setImageAuthor(
        `${baseUrl.slice(0, -4)}/uploads/${entrepreneur.profileUrl}`
      );
    } else {
      setImageAuthor(DefaultStartupPicture);
    }
  }, [startup]);

  useEffect(() => {
    if (startupStartDate) {
      let date = new Date(startupStartDate);

      date.setDate(date.getDate() + 1);

      if (!isNaN(date.getTime())) {
        const formattedDate = new Intl.DateTimeFormat("en-GB", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        }).format(date);
        setStartDate(formattedDate);
      } else {
        console.error("Geçersiz tarih formatı:", startupStartDate);
        setStartDate("Geçersiz Tarih");
      }
    } else {
      setStartDate("Tarih Bulunamadı");
    }
  }, [startupStartDate]);

  return (
    <>
      <div className="group relative overflow-hidden rounded-sm bg-white shadow-one duration-300 hover:shadow-two dark:bg-dark dark:hover:shadow-gray-dark">
        <div
          className="relative block aspect-[37/22] w-full"
          onClick={() => navigate(`/view-startup/${startup.id}`)}
        >
          {/* "Learn More" Butonu */}
          <span className="absolute right-6 top-6 z-20 inline-flex items-center justify-center rounded-full bg-primary px-4 py-2 text-sm font-semibold capitalize text-white">
            Learn More
          </span>

          <img
            src={image || DefaultStartupPicture}
            alt="image"
            className="w-full h-full object-cover"
          />
        </div>

        <div className=" sm:p-8 md:px-6 md:py-8 lg:p-8 xl:px-5 xl:py-8 2xl:p-8">
          <h3>
            <div
              className="mb-4 block text-xl font-bold text-black hover:text-primary dark:text-white dark:hover:text-primary sm:text-2xl"
              onClick={() => navigate(`/view-startup/${startup.id}`)}
            >
              {startupName}
            </div>
          </h3>
          <p className="mb-6 border-b border-body-color border-opacity-10 pb-6 text-base font-medium text-body-color dark:border-white dark:border-opacity-10">
            {startupDescription}
          </p>
          <div className="flex items-center">
            <div className="mr-5 flex items-center border-r border-body-color border-opacity-10 pr-5 dark:border-white dark:border-opacity-10 xl:mr-3 xl:pr-3 2xl:mr-5 2xl:pr-5">
              <div className="mr-4">
                <div className="relative h-10 w-10 overflow-hidden rounded-full">
                  <img
                    src={imageAuthor || DefaultProfilePicture}
                    alt="author"
                    className="object-cover w-full h-full"
                    onClick={() => navigate(`/singleuser/${entrepreneur.id}`)}
                  />
                </div>
              </div>
              <div className="w-full ">
                <h4
                  className="mb-1 text-sm font-medium text-black hover:text-primary dark:text-white dark:hover:text-primary cursor-pointer"
                  onClick={() =>
                    entrepreneur?.id &&
                    navigate(`/singleuser/${entrepreneur.id}`)
                  }
                >
                  By {entrepreneur?.fullName ?? "Unknown"}
                </h4>

                <p className="text-xs text-body-color">
                  {entrepreneur.fullName}
                </p>
              </div>
            </div>
            <div className="inline-block">
              <h4 className="mb-1 text-sm font-medium text-dark dark:text-white">
                Date
              </h4>
              <p className="text-xs text-body-color">{startDate}</p>
            </div>
            {isRadar && (
              <button
                onClick={() => setShowModal(true)}
                className="absolute bottom-3 right-6 z-30 bg-white/70 hover:bg-white p-2 rounded-full shadow-md transition translate-x-1/2 -translate-y-1/2"
              >
                <Trash2 className="w-5 h-5 text-red-600" />
              </button>
            )}
          </div>
        </div>
        <ConfirmModal
          isOpen={showModal}
          onClose={() => setShowModal(false)}
          onConfirm={() => handleRemoveRadar(startup?.id)} 
          title="Emin misiniz?"
          message="Bu startup'ı radardan kaldırmak istiyor musunuz?"
        />
      </div>
    </>
  );
};

export default SingleStartup;
