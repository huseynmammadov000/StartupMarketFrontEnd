import { useNavigate } from "react-router-dom";//
import jsonData from "../baseUrl.json";//
import { useEffect, useState } from "react";//
import DefaultProfilePicture from "@assets/default-profile-picture.png";//

const baseUrl = jsonData.url;

const SingleInvestor = ({ investor }) => {
 
  const [image, setImage] = useState();
  const [imageAuthor, setImageAuthor] = useState(DefaultProfilePicture);
  const [startDate, setStartDate] = useState();

  const navigate = useNavigate();

  useEffect(() => {
    if (investor && investor.profileUrl) {
      setImage(`${baseUrl.slice(0, -4)}/uploads/${investor.profileUrl}`);
    } else {
      setImage(DefaultProfilePicture);
    }
  }, [investor]);

 

 
  return (
    <>
      <div className="group relative overflow-hidden rounded-sm bg-white shadow-one duration-300 hover:shadow-two dark:bg-dark dark:hover:shadow-gray-dark">
        <div
          className="relative block aspect-[37/22] w-full"
          onClick={() => navigate(`/singleuser/${investor?.id}`)}
        >
          <span className="absolute right-6 top-6 z-20 inline-flex items-center justify-center rounded-full bg-primary px-4 py-2 text-sm font-semibold capitalize text-white">
            Learn More
          </span>
          <img
            src={image }
            alt="image"
            className="w-full h-80 "
          />
        </div>
        <div className=" sm:p-8 md:px-6 md:py-8 lg:p-8 xl:px-5 xl:py-8 2xl:p-8">
          <h3>
            <div
              className="mb-4 block text-xl font-bold text-black hover:text-primary dark:text-white dark:hover:text-primary sm:text-2xl"
              onClick={() => navigate(`/singleuser/${investor?.id}`)}
            >
              {investor?.fullName}
            </div>
          </h3>
        
         
        </div>
      </div>
    </>
  );
};

export default SingleInvestor;
