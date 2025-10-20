import { useState } from 'react';

const useSaveStartupPhoto = ({fetchWithAuth,startupId}) => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const saveUpdatePhoto = async (photo) => {
    setIsLoading(true);
    setError(null);

    try {
      if (photo) {
        
        if (photo.startsWith("blob:")) {
          const response1 = await fetch(photo);
          const blob = await response1.blob();
          const file = new File([blob], "profile-photo.jpg", { type: blob.type });

          const formImageData = new FormData();
          formImageData.append("photo", file);

          const response = await fetchWithAuth(`/Startup/upload-update-startup-photo?startupId=${startupId}`, {
            method: "POST",
            body: formImageData,
          });

          if (response.ok) {
            console.log("Fotoğraf başarılı bir şekilde yüklendi.");
          } else {
            console.log("Fotoğraf yüklenemedi. Hata:", response.status);
            setError("Fotoğraf yüklenemedi.");
          }
        } 
            else if (photo.startsWith("data:image")) {
          const formImageData = new FormData();
          formImageData.append("photo", photo);

          const response = await fetchWithAuth(`/Statup/upload-update-startup-photo?startupId=${startupId}`, {
            method: "POST",
            body: formImageData,
          });

          if (response.ok) {
            console.log("Fotoğraf başarılı bir şekilde yüklendi.");
          } else {
            console.log("Fotoğraf yüklenemedi. Hata:", response.status);
            setError("Fotoğraf yüklenemedi.");
          }
        } 
        
       
        else if (photo instanceof File) {
          const formImageData = new FormData();
          formImageData.append("photo", photo);

          const response = await fetchWithAuth(`/Statup/upload-update-startup-photo?startupId=${startupId}`, {
            method: "POST",
            body: formImageData,
          });

          if (response.ok) {
            console.log("Fotoğraf başarılı bir şekilde yüklendi.");
          } else {
            console.log("Fotoğraf yüklenemedi. Hata:", response.status);
            setError("Fotoğraf yüklenemedi.");
          }
        } 
        
        else {
          setError("Geçersiz resim.");
        }
      } else {
        setError("Resim yok.");
      }
    } catch (error) {
      console.error("Bir hata oluştu:", error);
      setError("Bir hata oluştu.");
    } finally {
      setIsLoading(false);
    }
  };

  return { saveUpdatePhoto, isLoading, error };
};

export default useSaveStartupPhoto;
