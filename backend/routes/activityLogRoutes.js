const express = require("express");
const router = express.Router();

const activityLogController = require("../controllers/activityLogController");
const authMiddleware        = require("../middleware/authMiddleware");

// Get all logs
router.get("/all", authMiddleware, activityLogController.getAllLogs);

// Get logs by user
router.get("/user/:userId", authMiddleware, activityLogController.getLogsByUser);

// Get logs by module
router.get("/module/:module", authMiddleware, activityLogController.getLogsByModule);

module.exports = router;