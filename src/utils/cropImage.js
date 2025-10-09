import { createImage, getCroppedCanvas } from "./cropHelpers";

const getCroppedImg = async (imageSrc, pixelCrop) => {
  const image = await createImage(imageSrc);
  const croppedCanvas = getCroppedCanvas(image, pixelCrop);
  return new Promise((resolve) => {
    croppedCanvas.toBlob((blob) => {
      const fileUrl = URL.createObjectURL(blob);
      resolve(fileUrl);
    }, "image/jpeg");
  });
};

export default getCroppedImg;
