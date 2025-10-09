import { useState } from "react";
import defaultDocument from "@assets/default-document.png"//
import trash from "@assets/trash.png"//
import uploadPng from "@assets/upload.png"//

const FileUpload = ({files, setFiles }) => {
  const [previews, setPreviews] = useState(files);
  const [isDragging, setIsDragging] = useState(false);

  const handleFileChange = (e) => {
    const newFiles = Array.from(e.target.files);
    processFiles(newFiles);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const newFiles = Array.from(e.dataTransfer.files);
    processFiles(newFiles);
  };

  const processFiles = (newFiles) => {
    newFiles.forEach((file) => {
      const reader = new FileReader();

      reader.onload = () => {
        const isImage = file.type.startsWith("image/");
        setPreviews((prev) => [
          ...prev,
          {
            name: file.name,
            url: reader.result,
            type: file.type,
            isImage,
          },
        ]);
        setFiles((prevFiles) => [...prevFiles, file]);
      };

      if (file.type.startsWith("image/")) {
        reader.readAsDataURL(file);
      } else {
        reader.readAsText(file);
      }
    });
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDelete = (index) => {
    setPreviews((prevPreviews) => prevPreviews.filter((_, i) => i !== index));
    setFiles((prevFiles) => prevFiles.filter((_, i) => i !== index));
  };

  return (
    <div className="mt-3">
      <div
        className={`flex w-full items-center justify-center ${
          isDragging ? "bg-gray-200" : ""
        }`}
        onDragOver={handleDragOver}
        onDragEnter={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <label
          htmlFor="dropzone-file"
          className="flex h-64 w-full cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-300 bg-gray-50 hover:bg-gray-100"
        >
          <div className="flex flex-col items-center justify-center pb-6 pt-5">
            <img src={uploadPng} alt="upload" className="w-[100px]" />
            <p className="mb-2 text-sm text-gray-500">
              <span className="font-semibold">Click to upload</span> or drag and
              drop
            </p>
          </div>
          <input
            type="file"
            multiple
            onChange={handleFileChange}
            id="dropzone-file"
            className="hidden"
          />
        </label>
      </div>

      {previews.length > 0 && (
        <div className="mt-4">
          <div className="flex gap-3 overflow-auto rounded-lg border-2 border-dashed border-gray-300 bg-gray-50 p-2">
            {previews.map((file, index) => (
              <div className="flex flex-col items-center gap-2" key={index}>
                <img
                  src={file.isImage ? file.url : defaultDocument}
                  alt={file.name}
                  className="w-12 h-12 object-cover"
                />
                <span className="text-sm truncate w-[90px] text-center">{file.name}</span>
                <button
                  onClick={() => handleDelete(index)}
                  className=" text-white w-6 h-6 p-1 rounded-full"
                >
                  <img src={trash} alt="delete" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default FileUpload;
