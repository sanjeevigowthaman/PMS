const express = require("express");
const router = express.Router();
const reportController = require("../controllers/reportController");
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

router.get("/financial", authMiddleware, reportController.getFinancialReport);
router.get("/projects", authMiddleware, reportController.getProjectReport);
router.get("/tasks", authMiddleware, reportController.getTaskReport);
router.get("/clients", authMiddleware, reportController.getClientReport);

module.exports = router;