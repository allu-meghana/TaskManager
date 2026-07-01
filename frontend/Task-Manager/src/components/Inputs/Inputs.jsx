// import React, { useState } from 'react'
// import { FaRegEye, FaRegEyeSlash } from "react-icons/fa6";

// const Inputs = ({ value, onChange, label, placeholder, type }) => {
//   const [showPassword, setShowPassword] = useState(false);

//   const toggleShowPassword = () => setShowPassword(!showPassword);

//   return (
//     <div>
//       <label className='text-[13px] text-slate-800'>{label}</label>
//       <div className="input-box">
//         <input
//           type={type === "password" ? (showPassword ? "text" : "password") : type}
//           placeholder={placeholder}
//           className='w-full bg-transparent outline-none'
//           value={value}
//           onChange={onChange}
//         />

//         {type === "password" && (
//           <>
//             {showPassword ? (
//               <FaRegEye
//                 size={22}
//                 className='text-primary cursor-pointer'
//                 onClick={toggleShowPassword}
//               />
//             ) : (
//               <FaRegEyeSlash
//                 size={22}
//                 className='text-slate-400 cursor-pointer'
//                 onClick={toggleShowPassword}
//               />
//             )}
//           </>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Inputs;
import React, { useState } from 'react';
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa6";

const Inputs = ({ value, onChange, label, placeholder, type }) => {
  const [showPassword, setShowPassword] = useState(false);

  const toggleShowPassword = () => setShowPassword(!showPassword);

  return (
    <div className="mb-4">
      <label className="text-[13px] text-slate-800">{label}</label>
      <div className="input-box flex items-center border border-gray-300 rounded-md px-2 mt-1">
        <input
          type={type === "password" ? (showPassword ? "text" : "password") : type}
          placeholder={placeholder}
          className="w-full bg-transparent outline-none py-2"
          value={value}
          onChange={onChange}
        />
        {type === "password" && (
          <>
            {showPassword ? (
              <FaRegEye
                size={22}
                className="text-primary cursor-pointer"
                onClick={toggleShowPassword}
              />
            ) : (
              <FaRegEyeSlash
                size={22}
                className="text-slate-400 cursor-pointer"
                onClick={toggleShowPassword}
              />
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Inputs;

