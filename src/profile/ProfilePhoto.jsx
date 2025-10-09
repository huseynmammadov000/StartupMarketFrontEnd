import {  useRef } from "react";
import { useLoading } from "../../LoadingContext";
import { useFetchWithAuth } from "../utils/fetchWithAuth";

const ProfilePhoto = ({ image, setImage, defaultImage }) => {
  const fileInputRef = useRef(null);
  const { setLoading } = useLoading();
  const { fetchWithAuth } = useFetchWithAuth();

  const handleImageChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setImage(imageUrl);
    }
  };

  const handleRemoveImage = async () => {
    setImage(defaultImage);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }

    try {
      var response = await fetchWithAuth(`/Profile/delete-profile-picture`, {
        method: "Delete",
      });
    } catch (error) {
      console.error("Failed to delete profile picture:", error);
    }
  };

  return (
    <div className="flex flex-col md:flex-row items-center space-x-4  mb-8">
      <img
        src={image || defaultImage}
        alt="Profil"
        className="w-44 h-44 rounded-full object-cover border border-gray-300"
      />

      <div className="flex flex-col px-6 space-y-2">
        <label className="rounded-sm w-full bg-primary mt-3  md:mt-0 px-8 py-4 text-base font-semibold text-white duration-300 ease-in-out hover:bg-primary/80 mb-3">
          Change Profile Photo
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleImageChange}
          />
        </label>
        

        <button className="text-primary hover:underline" onClick={handleRemoveImage}>
          Remove
        </button>
      </div>
    </div>
  );
};

export default ProfilePhoto;
