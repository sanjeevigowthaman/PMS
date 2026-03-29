const express = require("express");
const router  = express.Router();

const dashboardController = require("../controllers/dashboardController");
const authMiddleware      = require("../middleware/authMiddleware");

// Full dashboard
router.get("/", authMiddleware, dashboardController.getDashboard);

// Individual sections
router.get("/overview",  authMiddleware, dashboardController.getOverview);
router.get("/tasks",     authMiddleware, dashboardController.getTasksOverview);
router.get("/team",      authMiddleware, dashboardController.getTeamPerformance);

module.exports = router;