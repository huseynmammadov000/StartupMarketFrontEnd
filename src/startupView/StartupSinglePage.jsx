import React, { useEffect, useState } from "react";
import TagButton from "../startup/TagButton"; //
import { useParams } from "react-router-dom"; //
import { useFetchWithAuth } from "../utils/fetchWithAuth"; //
import DefaultStartupPicture from "@assets/no-image.jpg"; //

import jsonData from "../baseUrl.json"; //
import SharePost from "../startup/SharePost"; //
import Svg1 from "./Svg1"; //

const baseUrl = jsonData.url; //

const StartupSinglePage = () => {
  const { id } = useParams();
  const { fetchWithAuth } = useFetchWithAuth();
  const [image, setImage] = useState(DefaultStartupPicture);
  const [check, setCheck] = useState(false);

  const [formData, setFormData] = useState();

  const [socialMedias, setSocialMedias] = useState();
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
      // setStartupId(data.id)
      // setPrevFiles(data.filePaths);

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
    };

    fetchStartup();
  }, []);

  useEffect(() => {
    const userId = localStorage.getItem("UserId");

    const checkStartup = async () => {
      const response = await fetchWithAuth(
        `/Startup/check-user-startup?startupId=${id}&userId=${userId}`
      );

      const data = await response.json();
      setCheck(data);
    };

    checkStartup();
  }, []);

  useEffect(() => {
    if (formData && formData.coverPhotoPath) {
      setImage(`${baseUrl.slice(0, -4)}/uploads/${formData.coverPhotoPath}`);
    } else {
      setImage(DefaultStartupPicture);
    }
  }, [formData]);
  return (
    <>
      <section className="pb-[120px] pt-[150px]">
        <div className="container">
          <div className="-mx-4 flex flex-wrap justify-center">
            <div className="w-full px-4 lg:w-8/12">
              <div>
                <h2 className="mb-8 text-3xl font-bold leading-tight text-black dark:text-white sm:text-4xl sm:leading-tight">
                  {formData?.startupName || "Startup Name "}
                </h2>

                <Svg1
                  formData={formData}
                  entrepreneur={formData?.entrepreneur}
                  startupId={id}
                  startupName={formData?.startupName}
                  check={check}
                />

                <div>
                  <p className="mb-10 text-base font-medium leading-relaxed text-body-color sm:text-lg sm:leading-relaxed lg:text-base lg:leading-relaxed xl:text-lg xl:leading-relaxed">
                    {formData?.startupSlogan || "Startup Slogan "}
                  </p>
                  <div className="mb-10 w-full overflow-hidden rounded">
                    <div className="relative aspect-[97/60] w-full sm:aspect-[97/44]">
                      <img
                        src={image || DefaultStartupPicture}
                        alt="image"
                        className="object-cover object-center w-full"
                      />
                    </div>
                  </div>
                  <p className="mb-8 text-wrap text-base font-medium leading-relaxed text-body-color sm:text-lg sm:leading-relaxed lg:text-base lg:leading-relaxed xl:text-lg xl:leading-relaxed">
                    {formData?.startupDescription}
                  </p>

                  <p className="mb-10 text-base font-medium leading-relaxed text-body-color sm:text-lg sm:leading-relaxed lg:text-base lg:leading-relaxed xl:text-lg xl:leading-relaxed">
                    {formData?.startupWebAddress}
                  </p>
                  <div className="items-center justify-between sm:flex">
                    <div className="mb-5">
                      <h4 className="mb-3 text-sm font-medium text-body-color">
                        Categories :
                      </h4>
                      <div className="flex items-center">
                        <TagButton
                          text={formData?.categoryStartupEmployeeCount?.range}
                        />
                        <TagButton
                          text={formData?.categoryStartupPhase.phaseName}
                        />
                        <TagButton
                          text={formData?.categoryStartupSector?.sectorName}
                        />
                      </div>
                    </div>
                    <div className="mb-5">
                      <h5 className="mb-3 text-sm font-medium text-body-color sm:text-right">
                        Social Medias :
                      </h5>
                      <div className="flex items-center sm:justify-end">
                        <SharePost socialMedia={formData?.socialMedia} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default StartupSinglePage;
