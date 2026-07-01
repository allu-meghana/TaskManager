// import React, { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import AuthLayout from "../../components/layouts/AuthLayout";
// import Inputs from "../../components/Inputs/Inputs";

// const Login = () => {
//   const navigate = useNavigate();
//   const [formData, setFormData] = useState({ email: "", password: "" });

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.type]: e.target.value });
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log("Login data:", formData);
//     navigate("/dashboard");
//   };

//   return (
//     <AuthLayout>
//       <form
//         onSubmit={handleSubmit}
//         className="bg-white shadow-lg rounded-xl px-8 py-6 w-full max-w-md"
//       >
//         <h2 className="text-2xl font-bold text-center text-blue-600 mb-4">
//           Login
//         </h2>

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
//           LOGIN
//         </button>

//         <p className="text-center text-sm mt-3">
//           Don’t have an account?{" "}
//           <Link to="/signup" className="text-blue-600 font-medium">
//             Sign Up
//           </Link>
//         </p>
//       </form>
//     </AuthLayout>
//   );
// };

// export default Login;
import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from '../../components/layouts/AuthLayout';
import Inputs from '../../components/Inputs/Inputs';
import { validateEmail } from '../../utils/helper';
import axiosInstance from '../../utils/axiosInstance';
import { API_PATHS } from '../../utils/apiPaths';
import { UserContext } from '../../context/UserContext';

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const {updateUser}=useContext(UserContext);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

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
    const response = await axiosInstance.post(API_PATHS.AUTH.LOGIN, { 
        email, 
        password 
    });

    const { token, role } = response.data;

    if (token) { 
        localStorage.setItem("token", token);
        updateUser(response.data)
        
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
      <div className="lg:w-[70%] h-3/4 md:h-full flex flex-col justify-center">
        <h3 className="text-xl font-semibold text-black">Welcome Back</h3>
        <p className="text-xs text-slate-700 mt-[5px] mb-6">
          Please enter your details to login
        </p>

        <form onSubmit={handleLogin}>
          <Inputs
            value={email}
            onChange={({ target }) => setEmail(target.value)}
            label="Email Address"
            placeholder="john@example.com"
            type="text"
          />
          <Inputs
            value={password}
            onChange={({ target }) => setPassword(target.value)}
            label="Password"
            placeholder="Min 8 characters"
            type="password"
          />

          {error && <p className="text-red-500 text-xs pb-2.5">{error}</p>}

          <button type="submit" className="btn-primary">
            LOGIN
          </button>

          <p className="text-[13px] text-slate-800 mt-3">
            Don't have an account?{" "}
            <Link to="/signup" className="font-medium text-primary underline">
              Sign Up
            </Link>
          </p>
        </form>
      </div>
    </AuthLayout>
  );
};

export default Login;
