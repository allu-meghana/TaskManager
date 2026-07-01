// import React from 'react';
import UI_IMG from "../../assets/images/auth-img.png"; // Fixed typo here

// const AuthLayout = ({ children }) => {
//   return (
//     <div className="flex">
//       <div className="w-screen h-screen md:w-[60vw] px-12 pt-8 pb-12">
//         <h2 className='text-lg font-medium text-black'>Task Manager</h2>
//         {children}
//       </div>
//       <div
//         className="hidden md:flex w-[40vw] h-screen items-center justify-center bg-blue-50 bg-cover bg-no-repeat bg-center overflow-hidden"
//         style={{ backgroundImage: `url(${UI_IMG})` }}
//       />
//     </div>
//   );
// };

// export default AuthLayout;


// // const AuthLayout = ({ children }) => {
// //   return (
// //     <div className="flex">
// //       <div className="w-screen h-screen md:w-[60vw] px-12 pt-8 pb-12 bg-red-100">
// //         <h2 className='text-lg font-medium text-black'>Task Manager</h2>
// //         {children}
// //       </div>
// //       {/* Remove background image for now */}
// //       <div className="hidden md:flex w-[40vw] h-screen items-center justify-center bg-blue-50">
// //         Right Side
// //       </div>
// //     </div>
// //   );
// // };

import React from "react";

const AuthLayout = ({ children }) => {
  return (
    <div className="flex">
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-purple-100">
      {children}
    </div>
    <div className="hidden md:flex w-[40vw] h-screen items-center justify-center bg-blue-50 bg-[url('/bg-img.png')] bg-cover bg-no-repeat bg-center overflow-hidden">
      <img src={UI_IMG} className=" w-64 lg:w-[90%]" alt="" />
    </div>
    </div>
  );
};

export default AuthLayout;
