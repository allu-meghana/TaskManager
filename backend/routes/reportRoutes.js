const express=require("express");
const { adminOnly, protect } = require("../middlewares/authMiddleware");
const { exportUsersReport, exportTasksReport } = require("../controllers/reportController");

const router=express.Router();
router.get("/export/tasks",protect,adminOnly,exportTasksReport);

router.get("/export/users",protect,adminOnly,exportUsersReport);

module.exports=router;