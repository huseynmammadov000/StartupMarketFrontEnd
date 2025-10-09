import React, { useEffect, useState } from 'react';
import DatePicker from 'react-datepicker';
import "react-datepicker/dist/react-datepicker.css";

function StartupDateForm({ formData, setFormData }) {
  const [startDate, setStartDate] = useState();
  console.log("Start11",formData.startupStartDate);


  useEffect(()=>{
    setStartDate(formData.startupStartDate)
  },[formData])

  const handleDateChange = (date) => {
    setStartDate(date);
    setFormData({
      ...formData,
      startupStartDate: date, 
    });
  };

  return (
    <div className="mb-4">
      <label htmlFor="startDate" className="block text-sm text-dark dark:text-white mb-3">
        Startup Start Date
      </label>
      <div className="flex space-x-4">
        {/* Yıl Seçimi */}
        <div className="flex flex-col w-1/3">
          <label htmlFor="year" className="text-sm text-dark dark:text-white mb-1">
            Year
          </label>
          <DatePicker
            selected={startDate} // Seçilen tarih formData'dan alınıyor
            onChange={handleDateChange} // handleDateChange fonksiyonu ile formData'ya yaz
            dateFormat="yyyy" // Yalnızca yıl seçilsin
            showYearPicker // Yıl seçimi
            className="w-full rounded-md border-2 border-gray-300 dark:border-gray-600 bg-[#f8f8f8] dark:bg-[#2C303B] text-gray-900 dark:text-white px-6 py-3 text-base outline-none transition-all duration-300 focus:ring-2 focus:ring-[#4A6CF7] dark:focus:ring-[#4A6CF7]"
          />
        </div>

        {/* Ay Seçimi */}
        <div className="flex flex-col w-1/3">
          <label htmlFor="month" className="text-sm text-dark dark:text-white mb-1">
            Month
          </label>
          <DatePicker
            selected={startDate} // Seçilen tarih formData'dan alınıyor
            onChange={handleDateChange} // handleDateChange fonksiyonu ile formData'ya yaz
            dateFormat="MM" // Ay seçimi formatı
            showMonthYearPicker // Ay ve yıl seçimi
            className="w-full rounded-md border-2 border-gray-300 dark:border-gray-600 bg-[#f8f8f8] dark:bg-[#2C303B] text-gray-900 dark:text-white px-6 py-3 text-base outline-none transition-all duration-300 focus:ring-2 focus:ring-[#4A6CF7] dark:focus:ring-[#4A6CF7]"
          />
        </div>

        {/* Gün Seçimi */}
        <div className="flex flex-col w-1/3">
          <label htmlFor="day" className="text-sm text-dark dark:text-white mb-1">
            Day
          </label>
          <DatePicker
            selected={startDate} // Seçilen tarih formData'dan alınıyor
            onChange={handleDateChange} // handleDateChange fonksiyonu ile formData'ya yaz
            dateFormat="dd" // Gün seçimi formatı
            className="w-full rounded-md border-2 border-gray-300 dark:border-gray-600 bg-[#f8f8f8] dark:bg-[#2C303B] text-gray-900 dark:text-white px-6 py-3 text-base outline-none transition-all duration-300 focus:ring-2 focus:ring-[#4A6CF7] dark:focus:ring-[#4A6CF7]"
          />
        </div>
      </div>
    </div>
  );
}

export default StartupDateForm;
