import React from 'react'
import Select from "react-select";
import StartupDateForm from "./StartupDateForm";//

const StartupForm2 = ({categoryPhase,categoryEmployeeCount,categorySector,formData,setFormData,isActiveStartup,setIsActiveStartup,handleYesClick,handleNoClick}) => {

  return (
    <div> <div className="grid grid-cols-1 md:grid-rows-1 mt-5 gap-8 w-full">
    <label
      htmlFor="phase"
      className="ml-3 -mb-2 block text-sm text-dark dark:text-white"
    >
      Startup Phase *
    </label>
    <div className="flex flex-wrap gap-4 mb-4 justify-start">
      {categoryPhase?.map((category, index) => (
        <label
          key={index}
          className="flex items-center space-x-2 cursor-pointer"
        >
          <input
            type="radio"
            name="startupPhase"
            value={category?.phaseName}
            className="hidden peer"
            checked={category.id === formData.categoryStartupPhaseId}
            onChange={() =>
              setFormData({
                ...formData,
                categoryStartupPhaseId: category.id,
              })
            }
          />
          <div className="w-5 h-5 border-2 border-gray-400 rounded-full flex items-center justify-center peer-checked:border-[#4A6CF7] peer-checked:bg-[#4A6CF7]">
            <div className="w-3 h-3 rounded-full peer-checked:bg-[#4A6CF7]"></div>{" "}
          </div>
          <span className="text-gray-700">
            {category?.phaseName}
          </span>
        </label>
      ))}
    </div>
    <label
      htmlFor="employee count"
      className="ml-3 -mb-2 block text-sm text-dark dark:text-white"
    >
      Startup Employee count *
    </label>
    <div className="flex flex-wrap gap-4 mb-4 justify-start">
      {categoryEmployeeCount?.map((category, index) => (
        <label
          key={index}
          className="flex items-center space-x-2 cursor-pointer"
        >
          <input
            type="radio"
            name="startupEmployeeCount"
            value={category?.range}
            className="hidden peer"
            checked={category.id === formData.categoryStartupEmployeeCountId}
            onChange={() =>
              setFormData({
                ...formData,
                categoryStartupEmployeeCountId:
                  category.id,
              })
            }
          />
          <div className="w-5 h-5 border-2 border-gray-400 rounded-full flex items-center justify-center peer-checked:border-[#4A6CF7] peer-checked:bg-[#4A6CF7]">
            <div className="w-3 h-3 rounded-full peer-checked:bg-[#4A6CF7]"></div>{" "}
          </div>
          <span className="text-gray-700">
            {category?.range}
          </span>
        </label>
      ))}
    </div>

    <label
      htmlFor="startupSector"
      className="ml-3 -mb-5 block text-sm text-dark dark:text-white"
    >
      Startup Sector *
    </label>
    <Select
      options={categorySector?.map((category) => ({
        value: category.id,
        label: category.sectorName,
      }))
      
    }
    value={categorySector
        ?.map((category) => ({
          value: category.id,
          label: category.sectorName,
        }))
        .find((option) => option.value === formData.categoryStartupSectorId) || null} 
      onChange={(selectedOption) =>
        setFormData({
          ...formData,
          categoryStartupSectorId: selectedOption.value,
        })
      }
      placeholder="Select a sector..."
      isSearchable
      classNames={{
        control: () =>
          "bg-[#f8f8f8] dark:bg-[#2C303B] border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white rounded-md px-4 py-2 transition-all duration-300 focus:border-[#4A6CF7] dark:focus:border-[#4A6CF7] shadow-none max-w-[600px]",
        menu: () =>
          "bg-[#f8f8f8] dark:bg-[#2C303B] border border-gray-300 dark:border-gray-600 rounded-md shadow-md max-w-[600px]",
        singleValue: () =>
          "text-gray-900 dark:text-white max-w-[600px]",
        option: () =>
          "px-4 py-2 cursor-pointer bg-[#f8f8f8] dark:bg-[#2C303B] text-gray-900 dark:text-white max-w-[600px]",
        input: () =>
          "text-gray-900 dark:text-white max-w-[600px]",
      }}
    />

    <StartupDateForm
      formData={formData}
      setFormData={setFormData}
    />

    <div className="flex flex-row mb-20">
      <span
        onClick={handleYesClick}
        className={`${
          isActiveStartup
            ? "pointer-events-none text-primary"
            : "text-dark dark:text-white"
        } cursor-pointer font-semibold mx-4`}
      >
        Yes
      </span>

      <div
        onClick={() =>
          setIsActiveStartup(!isActiveStartup)
        }
        className="flex cursor-pointer items-center"
      >
        <div className="relative">
          <div className="h-4 w-10 rounded-full bg-[#1D2144] shadow-inner"></div>
          <div
            className={`${
              isActiveStartup ? "" : "translate-x-full"
            } absolute left-0 top-[-3px] flex h-5 w-5 items-center justify-center rounded-full bg-primary transition`}
          >
            <span className="h-3 w-3 rounded-full bg-white"></span>
          </div>
        </div>
      </div>

      <span
        onClick={handleNoClick}
        className={`${
          isActiveStartup
            ? "text-dark dark:text-white"
            : "pointer-events-none text-primary"
        } cursor-pointer font-semibold mx-4`}
      >
        No
      </span>
    </div>
  </div></div>
  )
}

export default StartupForm2