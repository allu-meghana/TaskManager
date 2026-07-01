const express=require("express");
const { adminOnly, protect } = require("../middlewares/authMiddleware");
const { getUserById, deleteUser, getUsers } = require("../controllers/userController");
const router=express.Router();
router.get("/",protect, adminOnly,getUsers);
router.get("/:id",protect,getUserById);
// router.delete("/:id",protect,adminOnly,deleteUser);---why deleteddd
router.get("/", (req, res) => {
  res.json({ message: "Users route is working" });
});

module.exports=router;
