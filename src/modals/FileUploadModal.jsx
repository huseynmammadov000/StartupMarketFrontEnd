import React, { useEffect, useState } from "react";//
import { AnimatePresence } from "framer-motion";//
import Svg1 from "./Svg1";
import closePng from "@assets/close.png";//
import jsonData from "../baseUrl.json";//
import trashPng from "@assets/trash.png";//
import FileUpload from "../common/FileUpload";//
const baseUrl = jsonData.url;//

import { motion } from "framer-motion";


const FileUploadModal = ({
  isOpen,
  onClose,
  files,
  setFiles,
  prevFiles,
  setPrevFiles,
}) => {
  const { theme } = "dark";

  const [initialPrevFiles, setInitialPrevFiles] = useState([]);
  const [initialFiles, setInitialFiles] = useState([]);
  console.log("Prev", prevFiles);
  console.log("Init", initialPrevFiles);
  useEffect(() => {
    if (prevFiles.length > 0 && initialPrevFiles.length === 0) {
      setInitialPrevFiles(prevFiles);
    }
    if(files.length > 0 && initialFiles.length === 0 ){
      setInitialFiles(files)
    }
  }, [isOpen,onClose]);

  const handleClose = () => {
    setPrevFiles(initialPrevFiles);
    setFiles(initialFiles);
    onClose();
  };

  const handleSave = ()=>{
    setInitialPrevFiles(prevFiles)
    setInitialFiles(files)
    onClose()
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.section
          id="contact"
          className="fixed inset-0 flex items-center justify-center mt-10 z-50 bg-black bg-opacity-70"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <div className="relative z-10 rounded-sm bg-white p-8 shadow-three dark:bg-gray-dark sm:p-11 lg:p-8 xl:p-11 max-w-[400px]">
            <button
              onClick={handleClose}
              className="absolute top-1 right-0 w-10 h-10"
            >
              <img src={closePng} className="w-8 h-8" alt="Close" />
            </button>

            <h3 className="mb-10 text-2xl font-bold leading-tight text-black dark:text-white">
              Change your password
            </h3>

            <div>
              {prevFiles.length > 0 && (
                <div className="border-dashed border-2 rounded-lg p-2">
                  {prevFiles.map((item, index) => (
                    <div key={index} className="flex items-center">
                      <a
                        target="_blank"
                        href={`${baseUrl.slice(0, -4)}/uploads/${item}`}
                        download
                        className="text-blue-500 hover:text-blue-800 text-lg"
                      >
                        file{index + 1}
                      </a>
                      <button
                        variant="secondary"
                        className="w-14 px-0 py-0"
                        onClick={() =>
                          setPrevFiles((prev) =>
                            prev.filter((_, i) => i !== index)
                          )
                          
                        }
                      >
                        <img
                          src={trashPng}
                          alt="delete"
                          className="w-4 h-4 mx-2"
                        />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              <FileUpload files={files} setFiles={setFiles} />
              <input
                type="submit"
                value="Save"
                className="mb-5 flex w-full cursor-pointer items-center justify-center rounded-sm bg-primary px-9 py-4 text-base font-medium text-white shadow-submit duration-300 hover:bg-primary/90 dark:shadow-submit-dark mt-8"
                onClick={handleSave}
              />
            </div>

            <Svg1 theme={theme} />
          </div>
        </motion.section>
      )}
    </AnimatePresence>
  );
};

export default FileUploadModal;
