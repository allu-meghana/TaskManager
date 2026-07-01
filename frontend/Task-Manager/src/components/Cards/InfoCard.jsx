// import React from 'react'


// const InfoCard = ({icon, label, value, color}) => {
//     return (
//     <div className="flex items-center gap-3">
//     <div className={`w-2 md:w-2 h-3 md:h-5 ${color} rounded-full`} />
//     <p className="text-xs md:text-[14px] text-gray-500">
//     <span className="text-sm md:text-[15px] [text-black font-semibold">{value}
//     </span>{label}
//     </p>
//     </div>
//     )

// }

// export default InfoCard

import React from "react";

const InfoCard = ({ icon, title, value }) => {
  return (
    <div className="bg-white shadow-md rounded-lg p-4 flex items-center gap-4">
      <div className="text-blue-600 text-2xl">{icon}</div>
      <div>
        <h4 className="text-sm md:text-base text-gray-500">{title}</h4>
        <span className="text-sm md:text-[15px] text-black font-semibold">
          {value}
        </span>
      </div>
    </div>
  );
};

export default InfoCard;
