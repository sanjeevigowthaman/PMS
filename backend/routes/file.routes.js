const express = require("express");

const router = express.Router();

const upload = require("../middleware/upload");

const fileController = require("../controllers/file.controller");

const authMiddleware = require("../middleware/authMiddleware");



router.post(
  "/upload",
  authMiddleware,
  upload.single("file"),
  fileController.uploadFile
);


router.get(
  "/project/:projectId",
  authMiddleware,
  fileController.getProjectFiles
);


router.get(
  "/task/:taskId",
  authMiddleware,
  fileController.getTaskFiles
);


router.delete(
  "/:id",
  authMiddleware,
  fileController.deleteFile
);


module.exports = router;