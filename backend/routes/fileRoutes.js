const express = require("express");
const router = express.Router();

const fileController = require("../controllers/file.controller");
const authMiddleware = require("../middleware/authMiddleware");
const upload = require("../middleware/upload");

// Upload file
router.post("/upload", authMiddleware, upload.single("file"), fileController.uploadFile);

// Get files by project
router.get("/project/:projectId", authMiddleware, fileController.getProjectFiles);

// Get files by task
router.get("/task/:taskId", authMiddleware, fileController.getTaskFiles);

// Delete file
router.delete("/:id", authMiddleware, fileController.deleteFile);

module.exports = router;