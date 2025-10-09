import Lottie from "react-lottie";
import animationData from "./src/assets/lottie/loading.json";
import { useLoading } from "./LoadingContext";
import { createPortal } from "react-dom";
import { useEffect } from "react";

const LoadingSpinner = () => {
  const { loading } = useLoading();

  useEffect(() => {
    document.body.style.overflow = loading ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [loading]);

  const defaultOptions = {
    loop: true,
    autoplay: true,
    animationData: animationData,
    rendererSettings: {
      preserveAspectRatio: "xMidYMid slice",
    },
  };

  return createPortal(
    loading && (
      <div className="fixed inset-0 flex items-center justify-center z-50 w-screen h-screen">
        <div className="bg-black bg-opacity-40 absolute inset-0"></div>
        <Lottie
          options={defaultOptions}
          height={500}  // Animasyonu büyüt
          width={500}   // Animasyonu büyüt
          isClickToPauseDisabled          
        />
      </div>
    ),
    document.body
  );
};

export default LoadingSpinner;
