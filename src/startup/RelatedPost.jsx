import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import DefaultStartupPicture from "@assets/no-image.jpg";//
import jsonData from "../baseUrl.json";//


const baseUrl = jsonData.url;

const RelatedPost = ({ startup }) => {
  const navigate = useNavigate(); 

    const [image, setImage] = useState(DefaultStartupPicture);
    const [startDate, setStartDate] = useState();
  useEffect(() => {
    if (startup && startup.coverPhotoPath) {
      setImage(`${baseUrl.slice(0, -4)}/uploads/${startup.coverPhotoPath}`);
    } else {
      setImage(DefaultStartupPicture);
    }
  }, [startup]);

  useEffect(() => {
    if (startup?.startupStartDate) {
      let date = new Date(startup?.startupStartDate);

      date.setDate(date.getDate() + 1);

      if (!isNaN(date.getTime())) {
        const formattedDate = new Intl.DateTimeFormat("en-GB", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        }).format(date);
        setStartDate(formattedDate);
      } else {
        console.error("Geçersiz tarih formatı:", startup?.startupStartDate);
        setStartDate("Geçersiz Tarih");
      }
    } else {
      setStartDate("Tarih Bulunamadı");
    }
  }, [startup?.startupStartDate]);

  
  return (
    <div className="flex items-center lg:block xl:flex  px-10">
      <div className="mr-5 lg:mb-3 xl:mb-0">
        <div className="relative h-[60px] w-[70px] overflow-hidden rounded-md sm:h-[75px] sm:w-[85px]">
          <img src={image} alt={startup?.startupName} className="w-full h-full object-cover rounded-md"  onClick={()=>navigate(`/view-startup/${startup?.id}`)}/>
        </div>
      </div>
      <div className="w-full">
        <h5>
          <span
           onClick={()=>navigate(`/view-startup/${startup?.id}`)}
            className="mb-[6px] block text-base font-medium leading-snug text-black hover:text-primary dark:text-white dark:hover:text-primary cursor-pointer"
          >
            {startup?.startupName}
          </span>
        </h5>
        <p className="text-xs font-medium text-body-color">{startDate}</p>
      </div>
    </div>
  );
};

export default RelatedPost;
