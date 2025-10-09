import { useState, useRef, useCallback } from "react";
import Cropper from "react-easy-crop";
import getCroppedImg from "../utils/cropImage";

const StartupPhoto = ({ image, setImage, defaultImage }) => {
  const fileInputRef = useRef(null);
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);
  const [isCropping, setIsCropping] = useState(false); 


  const handleImageChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setSelectedImage(null); 
      setIsCropping(true); 
      setSelectedImage(imageUrl); 
    }
  };
  
  const onCropComplete = useCallback((_, croppedAreaPixels) => {
    setCroppedAreaPixels(croppedAreaPixels);
  }, []);

  const handleCropSave = async () => {
    if (selectedImage && croppedAreaPixels) {
      const croppedImage = await getCroppedImg(
        selectedImage,
        croppedAreaPixels
      );
      setImage(croppedImage); 
      setIsCropping(false);
    }
  };

  const handleRemoveImage = () => {
    setImage(defaultImage);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <>
      <div className="flex items-center space-x-4 mb-8 w-full">
        <div className="flex-[2.85]">
          <img
            src={image || defaultImage}
            alt="Profil"
            className="w-[90%] h-[335px] object-cover border border-gray-300 rounded-lg cursor-pointer"
            onClick={() => fileInputRef.current.click()} 
          />
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleImageChange} 
          />
        </div>

        <div className="flex-[1] flex flex-col items-center space-y-3">
          <label className="rounded-sm w-full bg-primary px-4 py-2 text-sm font-semibold text-white duration-300 ease-in-out hover:bg-primary/80 text-center">
            Change
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleImageChange}
            />
          </label>

          <button
            className="text-primary hover:underline text-sm"
            onClick={handleRemoveImage}
          >
            Remove
          </button>
        </div>
      </div>

      {isCropping && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white p-4 rounded-lg shadow-lg w-[90%] max-w-lg">
            <h2 className="text-lg font-semibold mb-2">Adjust Image</h2>
            <div className="relative w-full h-64 bg-gray-200">
              <Cropper
                image={selectedImage}
                crop={crop}
                zoom={zoom}
                aspect={2} 
                onCropChange={setCrop}
                onZoomChange={setZoom}
                onCropComplete={onCropComplete}
              />
            </div>
            <div className="flex justify-between mt-4">
              <button
                className="bg-gray-400 px-4 py-2 rounded-md text-white"
                onClick={() => setIsCropping(false)}
              >
                Cancel
              </button>
              <button
                className="bg-primary px-4 py-2 rounded-md text-white"
                onClick={handleCropSave}
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default StartupPhoto;
