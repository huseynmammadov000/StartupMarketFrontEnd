import React from "react";

const StartupForm1 = ({ formData, setFormData,isSocialMedias,setIsSocialMedias,modalOpen,setModalOpen,socialMedias }) => {
  return (
    <div className="md:grid md:grid-cols-2 gap-8 w-full">
      <div className="">
        <label
          htmlFor="name"
          className="mb-3 block text-sm text-dark dark:text-white"
        >
          Startup Name *
        </label>
        <input
          value={formData.startupName}
          type="text"
          name="name"
          placeholder="Enter your full name"
          className="border-stroke dark:text-body-color-dark dark:shadow-two w-full rounded-sm border bg-[#f8f8f8] px-6 py-3 text-base text-body-color outline-none transition-all duration-300 focus:border-primary dark:border-transparent dark:bg-[#2C303B] dark:focus:border-primary dark:focus:shadow-none"
          onChange={(e) =>
            setFormData({
              ...formData,
              startupName: e.target.value,
            })
          }
        />
      </div>
      <div className="">
        <label
          htmlFor="slogan"
          className="mb-3 block text-sm text-dark dark:text-white"
        >
          Startup Slogan
        </label>
        <input
          value={formData.startupSlogan}
          type="text"
          name="slogan"
          placeholder="Enter your full name"
          className="border-stroke dark:text-body-color-dark dark:shadow-two w-full rounded-sm border bg-[#f8f8f8] px-6 py-3 text-base text-body-color outline-none transition-all duration-300 focus:border-primary dark:border-transparent dark:bg-[#2C303B] dark:focus:border-primary dark:focus:shadow-none"
          onChange={(e) =>
            setFormData({
              ...formData,
              startupSlogan: e.target.value,
            })
          }
        />
      </div>
      <div className="mb-4  md:mb-2">
        <label
          htmlFor="description"
          className="mb-3 block text-sm text-dark dark:text-white"
        >
          Description
        </label>
        <textarea
          value={formData.startupDescription}
          name="description"
          placeholder="Enter a detailed description"
          className="border-stroke dark:text-body-color-dark dark:shadow-two w-full h-40 rounded-sm border bg-[#f8f8f8] px-6 py-3 text-base text-body-color outline-none transition-all duration-300 focus:border-primary dark:border-transparent dark:bg-[#2C303B] dark:focus:border-primary dark:focus:shadow-none"
          onChange={(e) =>
            setFormData({
              ...formData,
              startupDescription: e.target.value,
            })
          }
        />
      </div>
      <div className="flex justify-center items-center mb-4 md:mb-0">
        <button
          className="rounded-sm bg-primary px-8 py-4 text-base font-semibold text-white duration-300 ease-in-out hover:bg-primary/80 w-44"
          onClick={() => setModalOpen(!modalOpen)}
        >
          Upload File
        </button>
      </div>
      <div className="mb-2">
        <label
          htmlFor="address"
          className="mb-3 block text-sm text-dark dark:text-white"
        >
          Address *
        </label>
        <input
          value={formData.startupAddress}
          type="text"
          name="address"
          placeholder="Enter your full name"
          className="border-stroke dark:text-body-color-dark dark:shadow-two w-full rounded-sm border bg-[#f8f8f8] px-6 py-3 text-base text-body-color outline-none transition-all duration-300 focus:border-primary dark:border-transparent dark:bg-[#2C303B] dark:focus:border-primary dark:focus:shadow-none"
          onChange={(e) =>
            setFormData({
              ...formData,
              startupAddress: e.target.value,
            })
          }
        />
      </div>
      <div className="mb-2">
        <label
          htmlFor="web address"
          className="mb-3 block text-sm text-dark dark:text-white"
        >
          Startup Web Address
        </label>
        <input
          value={formData.startupWebAddress}
          type="text"
          name="web address"
          placeholder="Enter your full name"
          className="border-stroke dark:text-body-color-dark dark:shadow-two w-full rounded-sm border bg-[#f8f8f8] px-6 py-3 text-base text-body-color outline-none transition-all duration-300 focus:border-primary dark:border-transparent dark:bg-[#2C303B] dark:focus:border-primary dark:focus:shadow-none"
          onChange={(e) =>
            setFormData({
              ...formData,
              startupWebAddress: e.target.value,
            })
          }
        />
      </div>
     
      <div className="mb-6 flex flex-col items-center justify-center gap-3 mt-6 text-sm md:text-base">
        <p className="w-full text-center font-medium text-body-color">
          Social Medias?
        </p>

        <div className="flex flex-row ">
          <span
            onClick={() => setIsSocialMedias(true)}
            className={`${
              isSocialMedias
                ? "pointer-events-none text-primary"
                : "text-dark dark:text-white"
            } cursor-pointer font-semibold mx-4`}
          >
            Yes
          </span>

          <div
            onClick={() => setIsSocialMedias(!isSocialMedias)}
            className="flex cursor-pointer items-center"
          >
            <div className="relative">
              <div className="h-4 w-10 rounded-full bg-[#1D2144] shadow-inner"></div>
              <div
                className={`${
                  isSocialMedias ? "" : "translate-x-full"
                } absolute left-0 top-[-3px] flex h-5 w-5 items-center justify-center rounded-full bg-primary transition`}
              >
                <span className="h-3 w-3 rounded-full bg-white"></span>
              </div>
            </div>
          </div>

          <span
            onClick={() => setIsSocialMedias(false)}
            className={`${
              isSocialMedias
                ? "text-dark dark:text-white"
                : "pointer-events-none text-primary"
            } cursor-pointer font-semibold mx-4`}
          >
            No
          </span>
        </div>
      </div>
      {isSocialMedias && (
        <>
          <div className="mb-2 "></div>{" "}
          <div className="mb-2 ">
            <label
              htmlFor="facebook"
              className="mb-3 ml-3 block text-sm text-dark dark:text-white "
            >
              Facebook
            </label>
            <input
              value={socialMedias?.facebook}
              type="text"
              name="facebook"
              placeholder="Enter your full name"
              className="border-stroke  rounded-3xl dark:text-body-color-dark dark:shadow-two w-full  border bg-[#f8f8f8] px-6 py-3 text-base text-body-color outline-none transition-all duration-300 focus:border-primary dark:border-transparent dark:bg-[#2C303B] dark:focus:border-primary dark:focus:shadow-none"
              onChange={(e) =>
                setFormData({
                  ...formData,
                  facebook: e.target.value,
                })
              }
            />
          </div>{" "}
          <div className="mb-2">
            <label
              htmlFor="instagram"
              className="mb-3 block text-sm text-dark dark:text-white ml-3"
            >
              Instagram
            </label>
            <input
              value={socialMedias?.instagram}
              type="text"
              name="instagram"
              placeholder="Enter your full name"
              className="border-stroke dark:text-body-color-dark dark:shadow-two w-full rounded-3xl border bg-[#f8f8f8] px-6 py-3 text-base text-body-color outline-none transition-all duration-300 focus:border-primary dark:border-transparent dark:bg-[#2C303B] dark:focus:border-primary dark:focus:shadow-none"
              onChange={(e) =>
                setFormData({
                  ...formData,
                  instagram: e.target.value,
                })
              }
            />
          </div>{" "}
          <div className="mb-2">
            <label
              htmlFor="linkedin"
              className="mb-3 ml-3 block text-sm text-dark dark:text-white"
            >
              Linkedin
            </label>
            <input
              value={socialMedias?.linkedIn}
              type="text"
              name="linkedin"
              placeholder="Enter your full name"
              className="border-stroke dark:text-body-color-dark dark:shadow-two w-full rounded-3xl border bg-[#f8f8f8] px-6 py-3 text-base text-body-color outline-none transition-all duration-300 focus:border-primary dark:border-transparent dark:bg-[#2C303B] dark:focus:border-primary dark:focus:shadow-none"
              onChange={(e) =>
                setFormData({
                  ...formData,
                  linkedin: e.target.value,
                })
              }
            />
          </div>{" "}
          <div className="mb-2">
            <label
              htmlFor="youtube"
              className="mb-3 ml-3 block text-sm text-dark dark:text-white"
            >
              Youtube
            </label>
            <input
              value={socialMedias?.youTube}
              type="text"
              name="youtube"
              placeholder="Enter your full name"
              className="border-stroke dark:text-body-color-dark dark:shadow-two w-full rounded-3xl border bg-[#f8f8f8] px-6 py-3 text-base text-body-color outline-none transition-all duration-300 focus:border-primary dark:border-transparent dark:bg-[#2C303B] dark:focus:border-primary dark:focus:shadow-none"
              onChange={(e) =>
                setFormData({
                  ...formData,
                  youtube: e.target.value,
                })
              }
            />
          </div>{" "}
          <div className="mb-2">
            <label
              htmlFor="tik tok"
              className="mb-3 ml-3 block text-sm text-dark dark:text-white"
            >
              Tik Tok
            </label>
            <input
              value={socialMedias?.tikTok}
              type="tik tok"
              name="slogan"
              placeholder="Enter your full name"
              className="border-stroke dark:text-body-color-dark dark:shadow-two w-full rounded-3xl border bg-[#f8f8f8] px-6 py-3 text-base text-body-color outline-none transition-all duration-300 focus:border-primary dark:border-transparent dark:bg-[#2C303B] dark:focus:border-primary dark:focus:shadow-none"
              onChange={(e) =>
                setFormData({
                  ...formData,
                  tikTok: e.target.value,
                })
              }
            />
          </div>{" "}
          <div className="mb-2">
            <label
              htmlFor="slogan"
              className="mb-3 ml-3 block text-sm text-dark dark:text-white"
            >
              X
            </label>
            <input
              value={socialMedias?.twitter}
              type="text"
              name="slogan"
              placeholder="Enter your full name"
              className="border-stroke dark:text-body-color-dark dark:shadow-two w-full rounded-3xl border bg-[#f8f8f8] px-6 py-3 text-base text-body-color outline-none transition-all duration-300 focus:border-primary dark:border-transparent dark:bg-[#2C303B] dark:focus:border-primary dark:focus:shadow-none"
              onChange={(e) =>
                setFormData({
                  ...formData,
                  x: e.target.value,
                })
              }
            />
          </div>
        </>
      )}
      <div></div>
    </div>
  );
};

export default StartupForm1;
