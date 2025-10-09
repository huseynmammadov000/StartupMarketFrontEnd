import React from "react";
import mailPng from "@assets/mail.png";//
import phonePng from "@assets/phone-call.png";//

const Svg1 = ({ email, phone }) => {
  return (
    <div className="mb-5 flex items-center">
      <p className="mr-5 flex items-center text-base font-medium text-body-color">
        <span className="mr-3">
          <img src={mailPng} alt="email" className="w-4 h-4  object-cover" />
        </span>
        {email}
      </p>
      <p className="mr-5 flex items-center text-base font-medium text-body-color">
        <span className="mr-3">
          <img src={phonePng} alt="phone" className="w-4 h-4  object-cover" />
        </span>
        + {phone}
      </p>
    
    </div>
  );
};

export default Svg1;
