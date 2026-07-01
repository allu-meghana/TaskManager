// routes/uploadRoutes.js
const express = require("express");
const router = express.Router();
const upload = require("../middlewares/uploadMiddleware");

router.post("/image", upload.single("file"), (req, res) => {
    if (!req.file) {
        return res.status(400).json({ message: "No file uploaded" });
    }
    res.json({
        message: "File uploaded successfully",
        filePath: `/uploads/${req.file.filename}`,
    });
});

module.exports = router;
