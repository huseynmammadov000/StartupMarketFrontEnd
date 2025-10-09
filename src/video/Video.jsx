import React, { useState } from "react";
// import ModalVideo from "react-modal-video";
// import "react-modal-video/css/modal-video.css";

import video from "@assets/video.png"
const Video = () => {
  const [isOpen, setOpen] = useState(false);

  return (
    <section className="relative z-10 py-16 md:py-20 lg:py-28">
      <div className="container">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-black dark:text-white">We are ready to help</h2>
          <p className="text-gray-600 mt-4">
            There are many variations of passages of Lorem Ipsum available but the majority have suffered alteration in some form.
          </p>
        </div>

        <div className="flex justify-center">
          <div className="max-w-[770px] overflow-hidden rounded-md">
            <div className="relative aspect-video">
              <img src={video} alt="video" className="w-full h-full object-cover" />
              <div className="absolute inset-0 flex items-center justify-center">
                <button
                  aria-label="video play button"
                  onClick={() => setOpen(true)}
                  className="flex h-[70px] w-[70px] items-center justify-center rounded-full bg-white bg-opacity-75 text-primary transition hover:bg-opacity-100"
                >
                  <svg width="16" height="18" viewBox="0 0 16 18" className="fill-current">
                    <path d="M15.5 8.13397C16.1667 8.51888 16.1667 9.48112 15.5 9.86602L2 17.6603C1.33333 18.0452 0.499999 17.564 0.499999 16.7942L0.5 1.20577C0.5 0.43597 1.33333 -0.0451549 2 0.339745L15.5 8.13397Z" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
{/* 
      <ModalVideo
        channel="youtube"
        autoplay
        isOpen={isOpen}
        videoId="L61p2uyiMSo"
        onClose={() => setOpen(false)}
      /> */}

      {/* <div className="absolute bottom-0 left-0 right-0 z-[-1] h-full w-full bg-[url('assets/video/shape.svg')]
 bg-cover bg-center bg-no-repeat"></div> */}
    </section>
  );
};

export default Video;
