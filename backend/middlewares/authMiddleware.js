// const jwt = require("jsonwebtoken");
// const User = require("../models/User");
// const bcrypt=require("bcryptjs");
// // middleware to protect routes
// const protect = async (req, res, next) => {
//   try {
//     let token = req.headers.authorization; // ✅ fixed spelling
//     if (token && token.startsWith("Bearer")) { // ✅ fixed case
//       token = token.split(" ")[1]; // extract token
//       const decoded = jwt.verify(token, process.env.JWT_SECRET);
//       req.user = await User.findById(decoded.id).select("-password");
//       next();
//     } else {
//       res.status(401).json({ message: "Not authorized, no token" });
//     }
//   } catch (error) {
//     res.status(401).json({ message: "Token failed", error: error.message });
//   }
// };

// // middleware for admin only access
// const adminOnly = (req, res, next) => {
//   if (req.user && req.user.role === "admin") {
//     next();
//   } else {
//     res.status(403).json({ message: "Access denied, admin only" });
//   }
// };

// module.exports = { protect, adminOnly };

const jwt = require("jsonwebtoken");
const User = require("../models/User");

// Middleware to protect routes
const protect = async (req, res, next) => {
  try {
    let token;

    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer")
    ) {
      token = req.headers.authorization.split(" ")[1];

      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = await User.findById(decoded.id).select("-password");
      if (!req.user) {
        return res.status(401).json({ message: "User not found" });
      }
      next();
    } else {
      return res.status(401).json({ message: "Not authorized, no token" });
    }
  } catch (error) {
    res.status(401).json({ message: "Not authorized", error: error.message });
  }
};

// Middleware for admin-only routes
const adminOnly = (req, res, next) => {
  if (req.user && req.user.role === "admin") {
    next();
  } else {
    res.status(403).json({ message: "Admin access only" });
  }
};

module.exports = { protect, adminOnly };
