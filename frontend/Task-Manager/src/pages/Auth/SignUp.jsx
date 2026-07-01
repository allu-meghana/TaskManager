import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from '../../components/layouts/AuthLayout';
import Inputs from '../../components/Inputs/Inputs';
import ProfilePhotoSelector from '../../components/Inputs/ProfilePhotoSelector';
import { validateEmail } from '../../utils/helper';
import { API_PATHS } from '../../utils/apiPaths';
import axiosInstance from '../../utils/axiosInstance';
import { UserContext } from '../../context/UserContext';
import uploadImage from '../../utils/uploadimage';

const SignUp = () => {
  const [profilePic, setProfilePic] = useState(null);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [adminInviteToken, setAdminInviteToken] = useState("");
const {updateUser}=useContext(UserContext);
  const navigate = useNavigate();
  const [error, setError] = useState(null);

  const handleSignUp = async (e) => {
    e.preventDefault();
     let profileImageUrl="";
    if (!fullName) {
      setError("Please enter full name");
      return;
    }
    if (!validateEmail(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    if (!password) {
      setError("Please enter the password");
      return;
    }
    setError("");
    try {
      // signup api call here

      //upload image if present
      if(profilePic){
        const imgUploadRes=await uploadImage(profilePic);
        profileImageUrl=imgUploadRes.imageUrl || "";
      }
      const response = await axiosInstance.post(API_PATHS.AUTH.REGISTER, {
        name: fullName,
        email,
        password,
        profileImageUrl,
        adminInviteToken
    });
    
    const { token, role } = response.data;

    if (token) {
        localStorage.setItem("token", token);
        updateUser(response.data);

        // Redirect based on role
        if (role === "admin") {
            navigate("/admin/dashboard");
        } else {
            navigate("/user/dashboard");
        }
    }
    } catch (error) {
       if (error.response && error.response.data.message) { 
        setError(error.response.data.message); 
    } else { 
        setError("Something went wrong.Please try again");
    }
    }
  };

  return (
    <AuthLayout>
      <div className='lg:w-[100%] h-auto md:h-full mt-10 flex flex-col justify-center'>
        <h3 className='text-xl font-semibold text-black'>Create an account</h3>
        <p className='text-xs text-slate-700 mt-[5px] mb-6'>
          Join us today by entering your details below.
        </p>

        <form onSubmit={handleSignUp}>
          <ProfilePhotoSelector image={profilePic} setImage={setProfilePic} />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Inputs
              value={fullName}
              onChange={({ target }) => setFullName(target.value)}
              label="Full Name"
              placeholder="John"
              type="text"
            />

            <Inputs
              value={email}
              onChange={({ target }) => setEmail(target.value)}
              label="Email Address"
              placeholder="john@example.com"
              type="text"
            />

            <Inputs
              value={adminInviteToken}
              onChange={({ target }) => setAdminInviteToken(target.value)}
              label="Admin Invite Token"
              placeholder="6 Digit Code"
              type="text"
            />

            <Inputs
              value={password}
              onChange={({ target }) => setPassword(target.value)}
              label="Password"
              placeholder="Min 8 characters"
              type="password"
            />
          </div>

          {error && <p className='text-red-500 text-xs pb-2.5'>{error}</p>}
          <button type='submit' className='btn-primary'>
            SIGN UP
          </button>
          <p className='text-[13px] text-slate-800 mt-3'>
            Already have an account?{" "}
            <Link to="/login" className='font-medium text-primary underline'>
              Login
            </Link>
          </p>
        </form>
      </div>
    </AuthLayout>
  );
};

export default SignUp;
// import React, { useState } from "react";
// import { Link } from "react-router-dom";
// import AuthLayout from "../../components/layouts/AuthLayout";
// import Inputs from "../../components/Inputs/Inputs";
// import ProfilePhotoSelector from "../../components/Inputs/ProfilePhotoSelector";

// const SignUp = () => {
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     password: "",
//     photo: null,
//   });

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.type]: e.target.value });
//   };

//   const handlePhotoSelect = (file) => {
//     setFormData({ ...formData, photo: file });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log("Signup data:", formData);
//   };

//   return (
//     <AuthLayout>
//       <form
//         onSubmit={handleSubmit}
//         className="bg-white shadow-lg rounded-xl px-8 py-6 w-full max-w-md"
//       >
//         <h2 className="text-2xl font-bold text-center text-blue-600 mb-4">
//           Sign Up
//         </h2>

//         <ProfilePhotoSelector onPhotoSelect={handlePhotoSelect} />

//         <Inputs
//           type="text"
//           placeholder="Enter your name"
//           value={formData.name}
//           onChange={handleChange}
//         />
//         <Inputs
//           type="email"
//           placeholder="Enter your email"
//           value={formData.email}
//           onChange={handleChange}
//         />
//         <Inputs
//           type="password"
//           placeholder="Enter your password"
//           value={formData.password}
//           onChange={handleChange}
//         />

//         <button type="submit" className=".btn-primary text-sm">
//           SIGN UP
//         </button>

//         <p className="text-center text-sm mt-3">
//           Already have an account?{" "}
//           <Link to="/login" className="text-blue-600 font-medium">
//             Login
//           </Link>
//         </p>
//       </form>
//     </AuthLayout>
//   );
// };

// export default SignUp;
