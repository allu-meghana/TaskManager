const Task=require("../models/Task");
const User=require("../models/User");
const bcrypt=require("bcryptjs");
const mongoose = require("mongoose");

// @desc get all users (admin only)
//@route get /api/users/
//@access provate (admin)
const getUsers=async (req,res)=>{
    try{
        // const users=await User.find({role:'member'}).select("-password");---------->afterrrrrrrrr
        // const users = await User.find({ role: "admin" }).select("-password");


        const users = await User.find().select("-password");

        const userWithTaskCounts=await Promise.all(users.map(async(user)=>{
        const pendingTasks=await Task.countDocuments({assignedTo:user._id,status:"Pending"});
        const inProgressTasks=await Task.countDocuments({assignedTo:user._id,status:"In Progress"});
        const completedTasks=await Task.countDocuments({assignedTo:user._id,status:"Completed"});
        return{
            ...user._doc,  //includnig all existing data
            pendingTasks,
            inProgressTasks,
            completedTasks,
        };
    
    }));
    res.json(userWithTaskCounts);
    }catch(error){
        res.status(500).json({message:"Server Error",error:error.message});
    }
};
//@desc get user by id
//@route get/api/users/:id
//@access private
const getUserById = async (req, res) => {
  try {
    console.log("📩 Incoming request for user:", req.params.id);

    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      console.log("❌ Invalid user ID format");
      return res.status(400).json({ message: "Invalid user ID" });
    }

    const user = await User.findById(req.params.id).select("-password");

    if (!user) {
      console.log("❌ User not found");
      return res.status(404).json({ message: "User not found" });
    }

    console.log("✅ Found user:", user.email);
    res.json(user);
  } catch (error) {
    console.error("🔥 Error in getUserById:", error.message);
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

//@desc Delete a user (admin only 0)
//@route Delete/api/users/:id
//@access Private (admin)
// const deleteUser=async(req,res)=>{
// try{

//     }catch(error){
//         res.status(500).json({message:"Server Error",error:error.message});
//     }

// }-->why deleteddddddddd
module.exports={getUsers,getUserById};